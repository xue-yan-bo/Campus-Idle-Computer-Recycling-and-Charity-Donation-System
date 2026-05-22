import React, { useEffect, useState } from 'react';
import { Card, Descriptions, Tag, Button, Spin, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { orderApi, OrderVO } from '../../api/order';

const OrderDetail: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<OrderVO | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const result = await orderApi.getOrderDetail(Number(orderId));
      setOrder(result);
    } catch (error: any) {
      message.error('获取订单详情失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" /></div>;
  }

  if (!order) {
    return <Card>订单不存在</Card>;
  }

  const paymentStatusMap: Record<string, { color: string; text: string }> = {
    UNPAID: { color: 'orange', text: '待支付' },
    PAID: { color: 'green', text: '已支付' },
  };

  const orderStatusMap: Record<string, { color: string; text: string }> = {
    PENDING: { color: 'blue', text: '待处理' },
    COMPLETED: { color: 'green', text: '已完成' },
    CANCELLED: { color: 'red', text: '已取消' },
  };

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/orders')}
        style={{ marginBottom: 16 }}
      >
        返回订单列表
      </Button>

      <Card title="订单详情">
        <Descriptions bordered column={2}>
          <Descriptions.Item label="订单编号" span={2}>{order.orderNo}</Descriptions.Item>
          <Descriptions.Item label="电脑名称" span={2}>{order.computerTitle || '-'}</Descriptions.Item>
          <Descriptions.Item label="支付金额">
            <span style={{ fontSize: 18, fontWeight: 'bold', color: '#fa8c16' }}>¥{order.totalAmount}</span>
          </Descriptions.Item>
          <Descriptions.Item label="支付状态">
            <Tag color={paymentStatusMap[order.paymentStatus]?.color}>
              {paymentStatusMap[order.paymentStatus]?.text || order.paymentStatus}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="订单状态">
            <Tag color={orderStatusMap[order.orderStatus]?.color}>
              {orderStatusMap[order.orderStatus]?.text || order.orderStatus}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="创建时间">
            {new Date(order.createdAt).toLocaleString('zh-CN')}
          </Descriptions.Item>
          {order.paidAt && (
            <Descriptions.Item label="支付时间">
              {new Date(order.paidAt).toLocaleString('zh-CN')}
            </Descriptions.Item>
          )}
        </Descriptions>
      </Card>
    </div>
  );
};

export default OrderDetail;
