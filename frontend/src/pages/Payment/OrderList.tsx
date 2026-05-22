import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Button, Space, Select, message, Empty } from 'antd';
import { EyeOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { orderApi, OrderVO } from '../../api/order';
import './OrderList.css';

const { Option } = Select;

const OrderList: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderVO[]>([]);
  const [loading, setLoading] = useState(false);
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string | undefined>();
  const [orderStatusFilter, setOrderStatusFilter] = useState<string | undefined>();

  useEffect(() => {
    loadOrders();
  }, [paymentStatusFilter, orderStatusFilter]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const result = await orderApi.getMyOrders({
        paymentStatus: paymentStatusFilter,
        orderStatus: orderStatusFilter,
        current: 1,
        size: 100
      });
      setOrders(result.records || []);
    } catch (error: any) {
      message.error(error.response?.data?.message || '加载订单失败');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = (orderId: number) => {
    navigate(`/orders/${orderId}`);
  };

  const handleGoBuy = () => {
    navigate('/computers');
  };

  const getPaymentStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      UNPAID: { color: 'orange', text: '待支付' },
      PAID: { color: 'green', text: '已支付' }
    };
    const { color, text } = statusMap[status] || { color: 'default', text: status };
    return <Tag color={color}>{text}</Tag>;
  };

  const getOrderStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      PENDING: { color: 'blue', text: '待处理' },
      COMPLETED: { color: 'green', text: '已完成' },
      CANCELLED: { color: 'red', text: '已取消' }
    };
    const { color, text } = statusMap[status] || { color: 'default', text: status };
    return <Tag color={color}>{text}</Tag>;
  };

  const columns = [
    {
      title: '订单编号',
      dataIndex: 'orderNo',
      key: 'orderNo',
      width: 200,
    },
    {
      title: '电脑名称',
      dataIndex: 'computerTitle',
      key: 'computerTitle',
    },
    {
      title: '支付金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount: number) => `¥${amount}`,
    },
    {
      title: '支付状态',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      render: (status: string) => getPaymentStatusTag(status),
    },
    {
      title: '订单状态',
      dataIndex: 'orderStatus',
      key: 'orderStatus',
      render: (status: string) => getOrderStatusTag(status),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time: string) => new Date(time).toLocaleString('zh-CN'),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: OrderVO) => (
        <Space size="middle">
          {record.paymentStatus === 'UNPAID' && record.orderStatus === 'PENDING' ? (
            <Button
              type="primary"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/payment/${record.id}`)}
            >
              去支付
            </Button>
          ) : (
            <Button
              type="link"
              size="small"
              onClick={() => handleViewDetail(record.id)}
            >
              查看详情
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="order-list-page">
      <Card
        title={
          <Space>
            <ShoppingCartOutlined />
            <span>我的订单</span>
          </Space>
        }
        extra={
          <Button type="primary" onClick={handleGoBuy}>
            去购买电脑
          </Button>
        }
      >
        <Space style={{ marginBottom: 16 }}>
          <Select
            placeholder="支付状态"
            allowClear
            style={{ width: 150 }}
            value={paymentStatusFilter}
            onChange={setPaymentStatusFilter}
          >
            <Option value="UNPAID">待支付</Option>
            <Option value="PAID">已支付</Option>
          </Select>
          <Select
            placeholder="订单状态"
            allowClear
            style={{ width: 150 }}
            value={orderStatusFilter}
            onChange={setOrderStatusFilter}
          >
            <Option value="PENDING">待处理</Option>
            <Option value="COMPLETED">已完成</Option>
            <Option value="CANCELLED">已取消</Option>
          </Select>
        </Space>

        <Table
          dataSource={orders}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={false}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无订单"
              >
                <Button type="primary" onClick={handleGoBuy}>
                  去购买电脑
                </Button>
              </Empty>
            )
          }}
        />
      </Card>
    </div>
  );
};

export default OrderList;