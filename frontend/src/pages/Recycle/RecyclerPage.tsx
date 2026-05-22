import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Button, Space, Select, Modal, Form, Input, InputNumber, message, Badge } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { getRecycleList, handleRecycleRequest, RecycleRequestVO } from '../../api/recycle';
import './RecyclerPage.css';

const { Option } = Select;
const { TextArea } = Input;

const RecyclerPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState<RecycleRequestVO[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | undefined>('PENDING');
  const [keyword, setKeyword] = useState('');
  const [handlingId, setHandlingId] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadRequests();
  }, [statusFilter, keyword]);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const result = await getRecycleList({
        status: statusFilter,
        keyword: keyword || undefined,
        current: 1,
        size: 100
      });
      setRequests((result as any).records || []);
    } catch (error: any) {
      message.error(error.response?.data?.message || '加载回收申请失败');
    } finally {
      setLoading(false);
    }
  };

  const handleProcess = (record: RecycleRequestVO) => {
    setHandlingId(record.id);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await handleRecycleRequest(handlingId!, values.status, values.notes, undefined);
      message.success('处理成功');
      setIsModalVisible(false);
      setHandlingId(null);
      loadRequests();
    } catch (error: any) {
      message.error(error.response?.data?.message || '处理失败');
    }
  };

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      PENDING: { color: 'orange', text: '待处理' },
      APPROVED: { color: 'green', text: '已通过' },
      REJECTED: { color: 'red', text: '已拒绝' },
      PROCESSING: { color: 'blue', text: '处理中' },
      COMPLETED: { color: 'success', text: '已完成' },
      CANCELLED: { color: 'default', text: '已取消' }
    };
    const { color, text } = statusMap[status] || { color: 'default', text: status };
    return <Tag color={color}>{text}</Tag>;
  };

  const columns = [
    {
      title: '电脑',
      dataIndex: 'computerTitle',
      key: 'computerTitle',
    },
    {
      title: '联系人',
      dataIndex: 'contactName',
      key: 'contactName',
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone',
    },
    {
      title: '回收方式',
      dataIndex: 'recycleMethod',
      key: 'recycleMethod',
      render: (method: string) => method === 'PICKUP' ? '上门取件' : '自行送达',
    },
    {
      title: '预约时间',
      dataIndex: 'appointmentTime',
      key: 'appointmentTime',
      render: (time: string) => time ? new Date(time).toLocaleString() : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: string) => new Date(time).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: RecycleRequestVO) => (
        <Space size="middle">
          {record.status === 'PENDING' && (
            <Button
              type="primary"
              size="small"
              icon={<CheckOutlined />}
              onClick={() => handleProcess(record)}
            >
              处理
            </Button>
          )}
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => {
              Modal.info({
                title: '申请详情',
                width: 600,
                content: (
                  <div>
                    <p><strong>电脑：</strong>{record.computerTitle}</p>
                    <p><strong>联系人：</strong>{record.contactName}</p>
                    <p><strong>联系电话：</strong>{record.contactPhone}</p>
                    <p><strong>回收方式：</strong>{record.recycleMethod === 'PICKUP' ? '上门取件' : '自行送达'}</p>
                    {record.recycleMethod === 'PICKUP' && (
                      <p><strong>取件地址：</strong>{record.pickupAddress || '未填写'}</p>
                    )}
                    <p><strong>预约时间：</strong>{record.appointmentTime ? new Date(record.appointmentTime).toLocaleString() : '-'}</p>
                    <p><strong>备注：</strong>{record.notes || '无'}</p>
                  </div>
                )
              });
            }}
          >
            查看
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="recycler-page">
      <Card
        title={
          <Space>
            <Badge count={requests.filter(r => r.status === 'PENDING').length} offset={[10, 0]}>
              回收管理
            </Badge>
          </Space>
        }
      >
        <Space style={{ marginBottom: 16 }}>
          <Select
            placeholder="状态筛选"
            allowClear
            style={{ width: 150 }}
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <Option value="PENDING">待处理</Option>
            <Option value="PROCESSING">处理中</Option>
            <Option value="COMPLETED">已完成</Option>
            <Option value="REJECTED">已拒绝</Option>
          </Select>
        </Space>

        <Table
          dataSource={requests}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={false}
        />
      </Card>

      <Modal
        title="处理回收申请"
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setIsModalVisible(false);
          setHandlingId(null);
        }}
        okText="确认"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="status"
            label="处理结果"
            rules={[{ required: true, message: '请选择处理结果' }]}
          >
            <Select placeholder="请选择处理结果">
              <Option value="APPROVED">通过</Option>
              <Option value="REJECTED">拒绝</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="notes"
            label="处理备注"
            rules={[{ required: true, message: '请输入处理备注' }]}
          >
            <TextArea rows={4} placeholder="请输入处理备注" />
          </Form.Item>
          <Form.Item
            name="actualPrice"
            label="最终成交价（元）"
          >
            <InputNumber min={0} style={{ width: '100%' }} placeholder="请输入最终成交价" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default RecyclerPage;