import React, { useState, useEffect } from 'react';
import { Card, Descriptions, Image, Tag, Button, Space, message, Spin } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, ShoppingCartOutlined, DollarOutlined } from '@ant-design/icons';
import { getComputerDetail, ComputerVO } from '../../api/computer';
import { addToCart } from '../../api/cart';
import { orderApi } from '../../api/order';
import { useAuthStore } from '../../store/authStore';

const ComputerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { userInfo } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [buying, setBuying] = useState(false);
  const [computer, setComputer] = useState<ComputerVO | null>(null);

  useEffect(() => {
    if (id) {
      fetchDetail();
    }
  }, [id]);

  const fetchDetail = async () => {
    setLoading(true);
    try {
      const response = await getComputerDetail(Number(id));
      console.log('Computer detail response:', response);
      setComputer(response);
    } catch (error) {
      console.error('获取详情失败:', error);
      message.error('获取详情失败');
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = async () => {
    setBuying(true);
    try {
      const orderId = await orderApi.createOrder(Number(id));
      message.success('订单创建成功');
      navigate(`/payment/${orderId}`);
    } catch (error: any) {
      message.error(error.response?.data?.message || '创建订单失败');
    } finally {
      setBuying(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      await addToCart(Number(id));
      message.success('已加入购物车');
    } catch (error: any) {
      message.error(error.response?.data?.message || '加入购物车失败');
    }
  };

  const isAdmin = userInfo?.role === 'ADMIN';

  const canBuy = computer &&
    computer.purpose === 'SELL' &&
    computer.auditStatus === 'APPROVED' &&
    computer.userId !== userInfo?.id;

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!computer) {
    return <Card>电脑信息不存在</Card>;
  }

  const purposeMap: any = {
    'SELL': { text: '出售', color: 'blue' },
    'RECYCLE': { text: '回收', color: 'green' },
    'DONATE': { text: '捐赠', color: 'orange' },
  };

  const statusMap: any = {
    'PENDING': { text: '待审核', color: 'orange' },
    'APPROVED': { text: '已通过', color: 'green' },
    'REJECTED': { text: '已拒绝', color: 'red' },
  };

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => {
          if (window.history.length > 1) {
            navigate(-1);
          } else {
            navigate('/computers');
          }
        }}
        style={{ marginBottom: 16 }}
      >
        返回
      </Button>

      <Card title={computer.title}>
        {computer.imageUrls && computer.imageUrls.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <Image.PreviewGroup>
              {computer.imageUrls.map((url, index) => (
                <Image
                  key={index}
                  src={url}
                  width={200}
                  height={200}
                  style={{ objectFit: 'cover', marginRight: 8 }}
                />
              ))}
            </Image.PreviewGroup>
          </div>
        )}

        <Descriptions bordered column={2}>
          <Descriptions.Item label="品牌">{computer.brand || '-'}</Descriptions.Item>
          <Descriptions.Item label="型号">{computer.model || '-'}</Descriptions.Item>
          <Descriptions.Item label="CPU">{computer.cpu || '-'}</Descriptions.Item>
          <Descriptions.Item label="内存">{computer.memory || '-'}</Descriptions.Item>
          <Descriptions.Item label="硬盘">{computer.hardDisk || '-'}</Descriptions.Item>
          <Descriptions.Item label="显卡">{computer.graphicsCard || '-'}</Descriptions.Item>
          <Descriptions.Item label="屏幕尺寸">{computer.screenSize || '-'}</Descriptions.Item>
          <Descriptions.Item label="购买日期">{computer.purchaseDate || '-'}</Descriptions.Item>
          <Descriptions.Item label="使用时长">{computer.usageDuration || '-'}</Descriptions.Item>
          <Descriptions.Item label="外观状况">
            {computer.appearanceCondition ? ({'NEW':'全新','GOOD':'良好','NORMAL':'一般','WORN':'较旧'} as Record<string,string>)[computer.appearanceCondition] || computer.appearanceCondition : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="功能状态">
            {computer.functionalStatus ? ({'PERFECT':'完好','GOOD':'良好','MINOR_ISSUE':'轻微问题','MAJOR_ISSUE':'严重故障'} as Record<string,string>)[computer.functionalStatus] || computer.functionalStatus : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="价格">
            {computer.purpose === 'DONATE' ? <Tag color="orange">公益捐赠</Tag> : computer.price ? `¥${computer.price}` : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="用途">
            <Tag color={purposeMap[computer.purpose]?.color}>
              {purposeMap[computer.purpose]?.text || computer.purpose}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag color={statusMap[computer.auditStatus]?.color}>
              {statusMap[computer.auditStatus]?.text || computer.auditStatus}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="浏览次数">{computer.viewCount}</Descriptions.Item>
          <Descriptions.Item label="发布人">{computer.realName}</Descriptions.Item>
          <Descriptions.Item label="发布时间" span={2}>
            {new Date(computer.createdAt).toLocaleString()}
          </Descriptions.Item>
          <Descriptions.Item label="详细描述" span={2}>
            {computer.description || '暂无描述'}
          </Descriptions.Item>
          <Descriptions.Item label="设备检测报告" span={2}>
            {computer.deviceCondition || '暂无检测报告'}
          </Descriptions.Item>
          <Descriptions.Item label="捐赠标记">
            <Tag color={computer.donationTag ? 'green' : 'default'}>
              {computer.donationTag ? '愿意捐赠' : '否'}
            </Tag>
          </Descriptions.Item>
        </Descriptions>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Space size="large">
            {isAdmin ? (
              <Tag color="purple" style={{ fontSize: 14, padding: '4px 12px' }}>管理员查看模式</Tag>
            ) : canBuy ? (
              <>
                <Button
                  type="default"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  style={{ borderColor: '#fa8c16', color: '#fa8c16' }}
                >
                  加入购物车
                </Button>
                {computer.purpose === 'SELL' && (
                  <Button
                    type="primary"
                    size="large"
                    icon={<DollarOutlined />}
                    loading={buying}
                    onClick={handleBuyNow}
                    style={{ background: '#f5222d', borderColor: '#f5222d' }}
                  >
                    {buying ? '创建订单中...' : `立即购买 ¥${computer.price}`}
                  </Button>
                )}
              </>
            ) : computer.userId === userInfo?.id ? (
              <Button size="large" disabled>
                不能操作自己的电脑
              </Button>
            ) : computer.auditStatus !== 'APPROVED' ? (
              <Button size="large" disabled>
                该电脑未通过审核
              </Button>
            ) : null}
          </Space>
        </div>
      </Card>
    </div>
  );
};

export default ComputerDetail;
