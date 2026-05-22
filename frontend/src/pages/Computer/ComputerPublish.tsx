import React, { useState } from 'react';
import { Form, Input, InputNumber, Select, DatePicker, Button, Upload, message, Carousel } from 'antd';
import { PlusOutlined, ArrowLeftOutlined, LaptopOutlined, CameraOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { UploadFile } from 'antd';
import { publishComputer } from '../../api/computer';
import { uploadFile } from '../../api/file';
import './ComputerPublish.css';

const { TextArea } = Input;
const { Option } = Select;

const ComputerPublish: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [purpose, setPurpose] = useState<string>('SELL');

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const imageUrls: string[] = [];
      for (const file of fileList) {
        if (file.originFileObj) {
          const response = await uploadFile(file.originFileObj);
          imageUrls.push(response.data);
        }
      }

      const data = {
        ...values,
        purchaseDate: values.purchaseDate?.format('YYYY-MM-DD'),
        imageUrls,
      };

      await publishComputer(data);
      message.success('发布成功，等待管理员审核');
      navigate('/computers');
    } catch (error) {
      message.error('发布失败');
    } finally {
      setLoading(false);
    }
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>上传图片</div>
    </div>
  );

  return (
    <div className="publish-wrapper">
      <div className="publish-left-section">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ marginBottom: 16 }}
          type="text"
        >
          返回
        </Button>

        <div className="publish-header">
          <h2><LaptopOutlined style={{ marginRight: 10, color: '#1890ff' }} />发布电脑信息</h2>
          <p>填写电脑详细信息，提交后将由管理员审核</p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ purpose: 'SELL' }}
          className="publish-form"
        >
          <Form.Item
            label="标题"
            name="title"
            rules={[{ required: true, message: '请输入标题' }]}
          >
            <Input placeholder="请输入电脑标题" maxLength={100} />
          </Form.Item>

          <div className="form-row">
            <Form.Item
              label="用途"
              name="purpose"
              rules={[{ required: true, message: '请选择用途' }]}
            >
              <Select onChange={(val) => setPurpose(val)}>
                <Option value="SELL">出售</Option>
                <Option value="RECYCLE">回收</Option>
                <Option value="DONATE">捐赠</Option>
              </Select>
            </Form.Item>

            <Form.Item label="价格（元）" name="price">
              <InputNumber min={0} style={{ width: '100%' }} placeholder="捐赠可不填" />
            </Form.Item>
          </div>

          {purpose === 'DONATE' && (
            <div className="form-row">
              <Form.Item
                label="捐赠目的地"
                name="donationTarget"
                rules={[{ required: true, message: '请选择捐赠目的地' }]}
              >
                <Select placeholder="请选择捐赠到哪里">
                  <Option value="阳光希望小学">阳光希望小学 - 云南省昆明市盘龙区阳光路88号</Option>
                  <Option value="蓝天中学">蓝天中学 - 贵州省贵阳市南明区蓝天路12号</Option>
                  <Option value="春蕾公益基金会">春蕾公益基金会 - 北京市朝阳区公益西桥5号</Option>
                  <Option value="山区儿童助学中心">山区儿童助学中心 - 四川省凉山州西昌市教育路3号</Option>
                  <Option value="社区图书馆">社区图书馆 - 山西省太原市小店区学府街100号</Option>
                </Select>
              </Form.Item>

              <Form.Item label="联系人" name="donationContact">
                <Input placeholder="捐赠对接人姓名" />
              </Form.Item>
            </div>
          )}

          <div className="form-row">
            <Form.Item label="品牌" name="brand">
              <Input placeholder="如：联想、戴尔、华硕" />
            </Form.Item>

            <Form.Item label="型号" name="model">
              <Input placeholder="请输入型号" />
            </Form.Item>
          </div>

          <div className="form-row">
            <Form.Item label="CPU" name="cpu">
              <Input placeholder="如：Intel i5-10400" />
            </Form.Item>

            <Form.Item label="内存" name="memory">
              <Input placeholder="如：8GB DDR4" />
            </Form.Item>
          </div>

          <div className="form-row">
            <Form.Item label="硬盘" name="hardDisk">
              <Input placeholder="如：256GB SSD" />
            </Form.Item>

            <Form.Item label="显卡" name="graphicsCard">
              <Input placeholder="如：NVIDIA GTX 1650" />
            </Form.Item>
          </div>

          <div className="form-row">
            <Form.Item label="屏幕尺寸" name="screenSize">
              <Input placeholder="如：15.6英寸" />
            </Form.Item>

            <Form.Item label="购买日期" name="purchaseDate">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </div>

          <div className="form-row">
            <Form.Item label="使用时长" name="usageDuration">
              <Input placeholder="如：1年、2年" />
            </Form.Item>

            <Form.Item label="外观状况" name="appearanceCondition">
              <Select placeholder="请选择">
                <Option value="NEW">全新</Option>
                <Option value="GOOD">良好</Option>
                <Option value="NORMAL">一般</Option>
                <Option value="WORN">较旧</Option>
              </Select>
            </Form.Item>
          </div>

          <div className="form-row">
            <Form.Item label="功能状态" name="functionalStatus">
              <Select placeholder="请选择">
                <Option value="PERFECT">完好</Option>
                <Option value="GOOD">良好</Option>
                <Option value="MINOR_ISSUE">轻微问题</Option>
                <Option value="MAJOR_ISSUE">严重故障</Option>
              </Select>
            </Form.Item>

            <Form.Item label="捐赠标记" name="donationTag">
              <Select defaultValue={0}>
                <Option value={0}>否</Option>
                <Option value={1}>是（愿意捐赠）</Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item label="详细描述" name="description">
            <TextArea rows={3} placeholder="请详细描述电脑的配置、使用情况等" maxLength={500} />
          </Form.Item>

          <Form.Item label="设备检测报告" name="deviceCondition">
            <TextArea rows={2} placeholder="如电池健康度、屏幕状态等" maxLength={500} />
          </Form.Item>

          <Form.Item label="电脑图片">
            <Upload
              listType="picture-card"
              fileList={fileList}
              onChange={({ fileList }) => setFileList(fileList)}
              beforeUpload={() => false}
              maxCount={5}
            >
              {fileList.length >= 5 ? null : uploadButton}
            </Upload>
            <div style={{ color: '#999', fontSize: '12px' }}>最多上传5张图片，建议上传实物照片</div>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} size="large" block
              style={{ height: 46, borderRadius: 8, fontWeight: 500 }}>
              {loading ? '提交中...' : '提交发布'}
            </Button>
          </Form.Item>
        </Form>
      </div>

      <div className="publish-right-section">
        <div className="publish-carousel-container">
          <Carousel autoplay effect="fade" dotPosition="bottom">
            <div className="publish-carousel-slide">
              <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80" alt="笔记本电脑" />
              <div className="publish-slide-content">
                <h3><LaptopOutlined /> 闲置变宝</h3>
                <p>发布你的闲置电脑，让它找到新主人，实现价值最大化。</p>
              </div>
            </div>
            <div className="publish-carousel-slide">
              <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80" alt="回收利用" />
              <div className="publish-slide-content">
                <h3><CheckCircleOutlined /> 专业回收</h3>
                <p>专业回收团队上门评估，安全数据清除，环保处理。</p>
              </div>
            </div>
            <div className="publish-carousel-slide">
              <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80" alt="公益捐赠" />
              <div className="publish-slide-content">
                <h3><CameraOutlined /> 公益捐赠</h3>
                <p>将闲置设备捐赠给需要的人，用科技传递温暖与希望。</p>
              </div>
            </div>
          </Carousel>
        </div>

        <div className="publish-tips">
          <h4>发布小贴士</h4>
          <ul>
            <li>标题简洁明了，包含品牌和型号</li>
            <li>上传清晰的实物照片更容易成交</li>
            <li>详细描述使用情况和成色</li>
            <li>合理定价参考同类型二手市场</li>
            <li>提交后等待管理员审核即可</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ComputerPublish;
