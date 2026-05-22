import React from 'react';
import { Form, Input, Button, Card, message, Typography, Carousel, Select } from 'antd';
import { UserOutlined, LockOutlined, PhoneOutlined, MailOutlined, LaptopOutlined, HeartOutlined, SyncOutlined, SafetyCertificateOutlined, IdcardOutlined, BankOutlined, BookOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../../api/auth';
import '../Login/index.css';

const { Title, Text } = Typography;

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await register(values);
      message.success('注册成功，请登录');
      navigate('/login');
    } catch (error) {
      console.error('注册失败:', error);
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
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80" alt="加入我们" />
              <div className="slide-content">
                <h3><UserOutlined /> 加入我们</h3>
                <p>成为平台的一员，释放闲置电脑的潜力，开启您的公益与环保之旅。</p>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" alt="互助共享" />
              <div className="slide-content">
                <h3><SyncOutlined /> 互助共享</h3>
                <p>连接校园内的闲置资源与需求，打造互信、互助的数字资源循环生态。</p>
              </div>
            </div>
          </Carousel>
        </div>
        
        <div className="login-footer-text">
          © {new Date().getFullYear()} Campus Recycle System. All Rights Reserved.
        </div>
      </div>
      
      <div className="login-right-section" style={{ width: '560px' }}>
        <Card className="login-card" bordered={false} style={{ maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }}>
          <div className="login-header" style={{ marginBottom: '24px' }}>
            <Title level={3} className="login-title">创建账号</Title>
            <Text type="secondary" className="login-subtitle">请填写以下信息完成注册</Text>
          </div>

          <Form
            name="register"
            onFinish={onFinish}
            autoComplete="off"
            size="large"
            className="login-form"
            layout="vertical"
          >
            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item
                name="username"
                rules={[
                  { required: true, message: '请输入用户名' },
                  { pattern: /^[a-zA-Z0-9_]{4,20}$/, message: '需4-20位字母、数字或下划线' }
                ]}
                style={{ flex: 1 }}
              >
                <Input prefix={<UserOutlined className="input-icon" />} placeholder="用户名" className="login-input" />
              </Form.Item>

              <Form.Item
                name="realName"
                rules={[{ required: true, message: '请输入真实姓名' }]}
                style={{ flex: 1 }}
              >
                <Input prefix={<IdcardOutlined className="input-icon" />} placeholder="真实姓名" className="login-input" />
              </Form.Item>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item
                name="password"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6位' }
                ]}
                style={{ flex: 1 }}
              >
                <Input.Password prefix={<LockOutlined className="input-icon" />} placeholder="密码" className="login-input" />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: '请确认密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次密码不一致'));
                    },
                  }),
                ]}
                style={{ flex: 1 }}
              >
                <Input.Password prefix={<LockOutlined className="input-icon" />} placeholder="确认密码" className="login-input" />
              </Form.Item>
            </div>

            <Form.Item
              name="phone"
              rules={[
                { required: true, message: '请输入手机号' },
                { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
              ]}
            >
              <Input prefix={<PhoneOutlined className="input-icon" />} placeholder="手机号" className="login-input" />
            </Form.Item>

            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item name="gender" style={{ flex: 1 }}>
                <Select placeholder="性别（选填）">
                  <Select.Option value="MALE">男</Select.Option>
                  <Select.Option value="FEMALE">女</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="email"
                rules={[{ type: 'email', message: '邮箱格式不正确' }]}
                style={{ flex: 1 }}
              >
                <Input prefix={<MailOutlined className="input-icon" />} placeholder="邮箱（选填）" className="login-input" />
              </Form.Item>
            </div>
            
            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item name="college" style={{ flex: 1 }}>
                <Input prefix={<BankOutlined className="input-icon" />} placeholder="学院（选填）" className="login-input" />
              </Form.Item>

              <Form.Item name="major" style={{ flex: 1 }}>
                <Input prefix={<BookOutlined className="input-icon" />} placeholder="专业（选填）" className="login-input" />
              </Form.Item>
            </div>

            <Form.Item name="studentId" style={{ marginBottom: '16px' }}>
              <Input prefix={<IdcardOutlined className="input-icon" />} placeholder="学号/工号（选填）" className="login-input" />
            </Form.Item>

            <Form.Item style={{ marginBottom: '16px' }}>
              <Button type="primary" htmlType="submit" loading={loading} block className="login-button">
                立即注册
              </Button>
            </Form.Item>

            <div className="login-footer" style={{ marginTop: 0 }}>
              <Text type="secondary">已有账号？</Text>
              <Link to="/login" className="register-link">返回登录</Link>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Register;
