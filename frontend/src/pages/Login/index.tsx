import React from 'react';
import { Form, Input, Button, Card, message, Typography, Carousel } from 'antd';
import { UserOutlined, LockOutlined, LaptopOutlined, HeartOutlined, SafetyCertificateOutlined, SyncOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';
import './index.css';

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const response = await login(values);
      setAuth(response.token, response.userInfo);
      message.success('登录成功');
      navigate('/');
    } catch (error) {
      console.error('登录失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-left-section">
        <div className="login-brand">
          <div className="brand-logo">
            <LaptopOutlined />
            <HeartOutlined className="heart-icon" />
          </div>
          <h2>校园闲置电脑回收与公益捐赠系统</h2>
        </div>
        
        <div className="carousel-container">
          <Carousel autoplay effect="fade" dotPosition="bottom">
            <div className="carousel-slide">
              <img src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80" alt="回收利用" />
              <div className="slide-content">
                <h3><SyncOutlined /> 绿色循环</h3>
                <p>让闲置的计算机设备重获新生，减少电子垃圾排放，共建绿色环保校园。</p>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=80" alt="科技公益" />
              <div className="slide-content">
                <h3><HeartOutlined /> 爱心捐赠</h3>
                <p>将闲置资源定向捐赠给偏远山区与公益组织，用科技缩小数字鸿沟。</p>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80" alt="安全保障" />
              <div className="slide-content">
                <h3><SafetyCertificateOutlined /> 安全保障</h3>
                <p>规范化的回收评估机制与严格的平台监管，保障所有参与者的隐私与权益。</p>
              </div>
            </div>
          </Carousel>
        </div>
        
        <div className="login-footer-text">
          © {new Date().getFullYear()} Campus Recycle System. All Rights Reserved.
        </div>
      </div>
      
      <div className="login-right-section">
        <Card className="login-card" bordered={false}>
          <div className="login-header">
            <Title level={3} className="login-title">欢迎回来</Title>
            <Text type="secondary" className="login-subtitle">请登录您的账户以继续</Text>
          </div>

          <Form
            name="login"
            onFinish={onFinish}
            autoComplete="off"
            size="large"
            className="login-form"
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: '请输入用户名' }]}
            >
              <Input 
                prefix={<UserOutlined className="input-icon" />} 
                placeholder="请输入用户名"
                className="login-input"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: '请输入密码' }]}
            >
              <Input.Password 
                prefix={<LockOutlined className="input-icon" />} 
                placeholder="请输入密码"
                className="login-input"
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading} 
                block
                className="login-button"
              >
                登录
              </Button>
            </Form.Item>

            <div className="login-footer">
              <Text type="secondary">还没有账号？</Text>
              <Link to="/register" className="register-link">立即注册</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
