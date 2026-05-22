import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Button, List, Avatar, Tag, Space, Carousel, Modal, notification } from 'antd';
import {
  LaptopOutlined,
  ReconciliationOutlined,
  HeartOutlined,
  TrophyOutlined,
  RocketOutlined,
  SafetyOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  RightOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { getMyComputers } from '../../api/computer';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { userInfo } = useAuthStore();
  const [animationClass, setAnimationClass] = useState('');

  useEffect(() => {
    setAnimationClass('fade-in');
    checkAuditNotifications();
  }, []);

  const checkAuditNotifications = async () => {
    if (!userInfo || userInfo.role === 'ADMIN') return;
    try {
      const result = await getMyComputers(1, 100);
      const computers = (result as any).records || [];
      const approved = computers.filter((c: any) => c.auditStatus === 'APPROVED');
      const rejected = computers.filter((c: any) => c.auditStatus === 'REJECTED');

      const notifiedKey = `audit_notified_${userInfo.id}`;
      const notified = JSON.parse(localStorage.getItem(notifiedKey) || '[]');

      const newApproved = approved.filter((c: any) => !notified.includes(c.id));
      const newRejected = rejected.filter((c: any) => !notified.includes(c.id));

      if (newApproved.length > 0 || newRejected.length > 0) {
        Modal.info({
          title: '审核通知',
          width: 520,
          content: (
            <div style={{ maxHeight: 400, overflow: 'auto' }}>
              {newApproved.map((c: any) => (
                <div key={c.id} style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                  <strong>{c.title}</strong>
                  <Tag color="green" style={{ marginLeft: 8 }}>已通过</Tag>
                </div>
              ))}
              {newRejected.map((c: any) => (
                <div key={c.id} style={{ padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <CloseCircleOutlined style={{ color: '#ff4d4f', marginRight: 8 }} />
                  <strong>{c.title}</strong>
                  <Tag color="red" style={{ marginLeft: 8 }}>已拒绝</Tag>
                  {c.auditComment && (
                    <div style={{ marginTop: 4, marginLeft: 22, color: '#666', fontSize: 13 }}>
                      拒绝原因：{c.auditComment}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ),
          onOk() {
            const allIds = [...newApproved, ...newRejected].map((c: any) => c.id);
            localStorage.setItem(notifiedKey, JSON.stringify([...notified, ...allIds]));
          }
        });
      }
    } catch (error) {
      // ignore
    }
  };

  const features = [
    {
      icon: <RocketOutlined style={{ fontSize: '32px', color: '#1890ff' }} />,
      title: '快速发布',
      description: '一键发布闲置电脑，让资源快速流转'
    },
    {
      icon: <SafetyOutlined style={{ fontSize: '32px', color: '#52c41a' }} />,
      title: '安全可靠',
      description: '平台审核机制，保障交易安全'
    },
    {
      icon: <TeamOutlined style={{ fontSize: '32px', color: '#fa8c16' }} />,
      title: '公益捐赠',
      description: '参与公益活动，传递爱心温暖'
    },
    {
      icon: <ThunderboltOutlined style={{ fontSize: '32px', color: '#eb2f96' }} />,
      title: '积分奖励',
      description: '回收捐赠获积分，兑换丰厚奖品'
    }
  ];

  const announcements = [
    {
      title: '积分奖励规则公告',
      content: '捐赠电脑 +100积分 | 回收电脑 +50积分 | 成功出售 +30积分 | 每日登录 +5积分，积分可兑换精美礼品！',
      time: '置顶',
      type: 'warning'
    },
    {
      title: '欢迎使用校园闲置电脑回收系统',
      content: '本系统致力于帮助同学们处理闲置电脑，促进资源循环利用！',
      time: '2小时前',
      type: 'info'
    },
    {
      title: '本周捐赠活动火热进行中',
      content: '捐赠电脑可获得100积分奖励和公益证书，快来参加吧！',
      time: '5小时前',
      type: 'success'
    },
    {
      title: '电脑回收流程说明',
      content: '发布信息 → 选择回收方式 → 等待审核 → 完成回收 → 获得积分',
      time: '1天前',
      type: 'info'
    }
  ];

  return (
    <div style={{ 
      padding: '24px', 
      background: '#ffffff',
      minHeight: '100vh'
    }}>
      {/* 欢迎横幅 */}
      {/* 顶部轮播图 */}
      <Carousel autoplay effect="fade" style={{ marginBottom: '24px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <div>
          <div style={{
            height: '300px',
            background: 'url(https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80) center/cover',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)' }}></div>
            <h2 style={{ color: 'white', position: 'relative', zIndex: 1, fontSize: '32px', fontWeight: 'bold' }}>让闲置电脑发挥余热</h2>
          </div>
        </div>
        <div>
          <div style={{
            height: '300px',
            background: 'url(https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80) center/cover',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)' }}></div>
            <h2 style={{ color: 'white', position: 'relative', zIndex: 1, fontSize: '32px', fontWeight: 'bold' }}>科技传递温暖与爱心</h2>
          </div>
        </div>
        <div>
          <div style={{
            height: '300px',
            background: 'url(https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80) center/cover',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)' }}></div>
            <h2 style={{ color: 'white', position: 'relative', zIndex: 1, fontSize: '32px', fontWeight: 'bold' }}>绿色环保，资源回收利用</h2>
          </div>
        </div>
      </Carousel>


      {/* 数据统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card 
            style={{ 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              background: '#ffffff',
              border: 'none'
            }}
          >
            <Statistic
              title={<span style={{ color: '#666', fontSize: '14px' }}>电脑总数</span>}
              value={128}
              prefix={<LaptopOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontSize: '32px', fontWeight: 700 }}
              suffix={<span style={{ fontSize: '14px', color: '#999' }}>台</span>}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card 
            style={{ 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              background: '#ffffff',
              border: 'none'
            }}
          >
            <Statistic
              title={<span style={{ color: '#666', fontSize: '14px' }}>已回收</span>}
              value={56}
              prefix={<ReconciliationOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontSize: '32px', fontWeight: 700 }}
              suffix={<span style={{ fontSize: '14px', color: '#999' }}>台</span>}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card 
            style={{ 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              background: '#ffffff',
              border: 'none'
            }}
          >
            <Statistic
              title={<span style={{ color: '#666', fontSize: '14px' }}>已捐赠</span>}
              value={32}
              prefix={<HeartOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontSize: '32px', fontWeight: 700 }}
              suffix={<span style={{ fontSize: '14px', color: '#999' }}>台</span>}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card 
            style={{ 
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              background: '#ffffff',
              border: 'none'
            }}
          >
            <Statistic
              title={<span style={{ color: '#666', fontSize: '14px' }}>我的积分</span>}
              value={userInfo?.points || 0}
              prefix={<TrophyOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontSize: '32px', fontWeight: 700 }}
              suffix={<span style={{ fontSize: '14px', color: '#999' }}>分</span>}
            />
          </Card>
        </Col>
      </Row>

      {/* 功能特色 */}
      <Card 
        title={
          <span style={{ fontSize: '20px', fontWeight: 600 }}>
            ✨ 平台特色
          </span>
        }
        style={{ 
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          marginBottom: '24px'
        }}
      >
        <Row gutter={[24, 24]}>
          {features.map((feature, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <div style={{ 
                textAlign: 'center',
                padding: '24px',
                borderRadius: '12px',
                background: '#f8f9fa',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <div style={{ marginBottom: '16px' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
                  {feature.description}
                </p>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      {/* 系统公告 */}
      <Card 
        title={
          <span style={{ fontSize: '20px', fontWeight: 600 }}>
            📢 系统公告
          </span>
        }
        extra={
          <Button type="link" icon={<RightOutlined />}>
            查看更多
          </Button>
        }
        style={{ 
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}
      >
        <List
          itemLayout="horizontal"
          dataSource={announcements}
          renderItem={(item) => (
            <List.Item
              style={{ 
                padding: '16px',
                borderRadius: '8px',
                marginBottom: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f8f9fa';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <List.Item.Meta
                avatar={
                  <Avatar 
                    style={{ 
                      background: item.type === 'info' ? '#1890ff' : 
                                 item.type === 'success' ? '#52c41a' : '#faad14'
                    }}
                    icon={<ThunderboltOutlined />}
                  />
                }
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontWeight: 600 }}>{item.title}</span>
                    <Tag color={item.type === 'info' ? 'blue' : item.type === 'success' ? 'green' : 'orange'}>
                      {item.type === 'info' ? '通知' : item.type === 'success' ? '活动' : '说明'}
                    </Tag>
                  </div>
                }
                description={
                  <div>
                    <div style={{ marginBottom: '4px', color: '#666' }}>{item.content}</div>
                    <span style={{ fontSize: '12px', color: '#999' }}>{item.time}</span>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      </Card>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Home;
