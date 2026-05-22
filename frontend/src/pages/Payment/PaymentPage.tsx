import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Row, Col, Button, Spin, Alert, message, Space } from 'antd';
import { QrcodeOutlined, ArrowLeftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { orderApi, OrderVO, PaymentVO } from '../../api/order';
import './PaymentPage.css';

const PaymentPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<OrderVO | null>(null);
  const [payment, setPayment] = useState<PaymentVO | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (orderId) {
      loadOrderAndPayment();
    }
  }, [orderId]);

  const loadOrderAndPayment = async () => {
    setLoading(true);
    setError(null);
    try {
      const orderData = await orderApi.getOrderDetail(Number(orderId));
      setOrder(orderData);

      // 如果订单已支付，直接显示成功
      if (orderData.paymentStatus === 'PAID') {
        setPaid(true);
        setLoading(false);
        return;
      }

      // 否则生成支付二维码
      const paymentData = await orderApi.simulatePayment(Number(orderId));
      setPayment(paymentData);
    } catch (err: any) {
      console.error('加载失败:', err);
      const errMsg = err.message || '加载失败，请检查网络';
      setError(errMsg);
      message.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    setPaying(true);
    try {
      await orderApi.confirmPayment(Number(orderId));
      message.success('支付成功！');
      setPaid(true);
      // 刷新订单状态
      await loadOrderAndPayment();
    } catch (err: any) {
      console.error('支付失败:', err);
      const errMsg = err.message || '支付失败';
      message.error(errMsg);
    } finally {
      setPaying(false);
    }
  };

  const handleBack = () => {
    if (paid) {
      navigate('/orders');
    } else if (order?.computerId) {
      navigate(`/computers/${order.computerId}`);
    } else {
      navigate('/orders');
    }
  };

  if (loading) {
    return (
      <div className="payment-page">
        <Spin size="large" />
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="payment-page">
        <Card>
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Alert message={error} type="error" showIcon />
            <Button onClick={() => navigate('/orders')} style={{ marginTop: 16 }}>
              返回订单列表
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <Card
        title={
          <Space>
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={handleBack}
            >
              返回
            </Button>
            <span>{paid ? '支付成功' : '模拟支付'}</span>
          </Space>
        }
        className="payment-card"
      >
        {paid ? (
          <div className="payment-success">
            <CheckCircleOutlined className="success-icon" />
            <h2>支付成功</h2>
            <p>订单编号：{order?.orderNo}</p>
            <p>支付金额：¥{order?.totalAmount}</p>
            <Button type="primary" size="large" onClick={() => navigate('/orders')}>
              查看我的订单
            </Button>
          </div>
        ) : (
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card title="订单信息" size="small">
                <p><strong>订单编号：</strong>{order?.orderNo}</p>
                <p><strong>电脑名称：</strong>{order?.computerTitle}</p>
                <p><strong>支付金额：</strong><span className="amount">¥{order?.totalAmount}</span></p>
                <p><strong>订单状态：</strong>{order?.paymentStatus === 'UNPAID' ? '待支付' : '已支付'}</p>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card title="扫码支付" size="small" className="qrcode-card">
                <div className="qrcode-container">
                  <div className="qrcode-placeholder">
                    <QrcodeOutlined className="qrcode-icon" />
                    <p>模拟支付二维码</p>
                  </div>
                </div>
                <Alert
                  message="模拟支付说明"
                  description="点击下方按钮即可模拟完成支付，无需真实扫码"
                  type="info"
                  showIcon
                  style={{ marginTop: 16 }}
                />
                <Button
                  type="primary"
                  size="large"
                  block
                  loading={paying}
                  onClick={handleConfirmPayment}
                  style={{ marginTop: 16 }}
                >
                  {paying ? '支付中...' : '确认支付'}
                </Button>
              </Card>
            </Col>
          </Row>
        )}
      </Card>
    </div>
  );
};

export default PaymentPage;