import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Tag, message, Statistic, Table, Modal, Form, Input } from 'antd';
import {
  TrophyOutlined,
  GiftOutlined,
  HistoryOutlined,
  ShoppingOutlined,
  EnvironmentOutlined
} from '@ant-design/icons';
import { useAuthStore } from '../../store/authStore';
import request from '../../utils/request';

interface PointsRecord {
  id: number;
  points: number;
  reason: string;
  type: string;
  createdAt: string;
}

interface RewardItem {
  id: number;
  name: string;
  description: string;
  points: number;
  image: string;
  stock: number;
  category: string;
}

const PointsPage: React.FC = () => {
  const { userInfo } = useAuthStore();
  const [totalPoints, setTotalPoints] = useState(userInfo?.points || 0);
  const [history, setHistory] = useState<PointsRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [redeemModalVisible, setRedeemModalVisible] = useState(false);
  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);
  const [redeemForm] = Form.useForm();

  useEffect(() => {
    setTotalPoints(userInfo?.points || 0);
    fetchHistory();
    showWelcomeIfFirst();
  }, [userInfo?.points]);

  const showWelcomeIfFirst = () => {
    const key = `points_welcome_${userInfo?.id}`;
    if (!localStorage.getItem(key)) {
      Modal.info({
        title: '🎉 欢迎来到积分商城',
        width: 480,
        content: (
          <div style={{ lineHeight: 2 }}>
            <p>在这里你可以用积分兑换精美礼品！</p>
            <p><strong>积分获取方式：</strong></p>
            <ul style={{ paddingLeft: 20 }}>
              <li>捐赠电脑：每台 +100 积分</li>
              <li>回收电脑：每台 +50 积分</li>
              <li>成功出售：每台 +30 积分</li>
              <li>每日登录：每天 +5 积分</li>
            </ul>
            <p style={{ color: '#999' }}>快去参与回收和捐赠活动赚取积分吧！</p>
          </div>
        ),
        onOk() {
          localStorage.setItem(key, '1');
        }
      });
    }
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const result = await request.get('/points/my/history', { params: { current: 1, size: 20 } });
      setHistory((result as any)?.records || []);
    } catch (error) {
      console.error('获取积分记录失败');
    } finally {
      setLoading(false);
    }
  };

  const rewards: RewardItem[] = [
    { id: 1, name: '定制鼠标垫', description: '校园环保主题定制鼠标垫', points: 50, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&q=80', stock: 20, category: '生活' },
    { id: 2, name: '环保帆布袋', description: '绿色环保主题帆布袋', points: 80, image: 'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?w=300&q=80', stock: 15, category: '生活' },
    { id: 3, name: '无线蓝牙耳机', description: '高品质蓝牙5.0耳机', points: 200, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80', stock: 8, category: '数码' },
    { id: 4, name: '小米充电宝', description: '10000mAh移动电源', points: 300, image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=300&q=80', stock: 5, category: '数码' },
    { id: 5, name: '星巴克咖啡券', description: '任意中杯饮品兑换券', points: 120, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&q=80', stock: 30, category: '餐饮' },
    { id: 6, name: '校园文创笔记本', description: '精美校园主题笔记本套装', points: 60, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=300&q=80', stock: 25, category: '文具' },
    { id: 7, name: 'USB小台灯', description: '护眼LED台灯 三档调光', points: 150, image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=300&q=80', stock: 12, category: '生活' },
    { id: 8, name: '公益捐赠证书', description: '电子版公益捐赠荣誉证书', points: 10, image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&q=80', stock: 999, category: '荣誉' },
  ];

  const handleRedeem = (item: RewardItem) => {
    if (totalPoints < item.points) {
      message.warning('积分不足，继续参与回收和捐赠活动赚取积分吧！');
      return;
    }
    if (item.category === '荣誉') {
      Modal.confirm({
        title: '确认兑换',
        content: `确定使用 ${item.points} 积分兑换「${item.name}」吗？电子证书将发送到您的邮箱。`,
        okText: '确认兑换',
        cancelText: '取消',
        onOk: () => {
          message.success(`成功兑换「${item.name}」，证书已发送至您的邮箱`);
          setTotalPoints(prev => prev - item.points);
        }
      });
    } else {
      setSelectedReward(item);
      redeemForm.resetFields();
      setRedeemModalVisible(true);
    }
  };

  const handleConfirmRedeem = async () => {
    try {
      await redeemForm.validateFields();
      message.success(`成功兑换「${selectedReward?.name}」，我们将尽快为您发货`);
      setTotalPoints(prev => prev - (selectedReward?.points || 0));
      setRedeemModalVisible(false);
      setSelectedReward(null);
    } catch (error) {
      // form validation failed
    }
  };

  const historyColumns = [
    {
      title: '时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (time: string) => new Date(time).toLocaleString('zh-CN'),
    },
    {
      title: '积分变动',
      dataIndex: 'points',
      key: 'points',
      width: 100,
      render: (points: number) => (
        <span style={{ color: points > 0 ? '#52c41a' : '#ff4d4f', fontWeight: 600 }}>
          {points > 0 ? `+${points}` : points}
        </span>
      ),
    },
    {
      title: '原因',
      dataIndex: 'reason',
      key: 'reason',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: string) => {
        const map: Record<string, { color: string; text: string }> = {
          EARN: { color: 'green', text: '获得' },
          SPEND: { color: 'red', text: '消费' },
          DONATE: { color: 'orange', text: '捐赠奖励' },
          RECYCLE: { color: 'blue', text: '回收奖励' },
          SELL: { color: 'purple', text: '出售奖励' },
        };
        const { color, text } = map[type] || { color: 'default', text: type };
        return <Tag color={color}>{text}</Tag>;
      },
    },
  ];

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
      {/* 积分概览 */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={12}>
          <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', height: '100%' }}>
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <TrophyOutlined style={{ fontSize: 48, color: '#faad14', marginBottom: 16 }} />
              <Statistic
                title={<span style={{ fontSize: 16 }}>我的积分</span>}
                value={totalPoints}
                valueStyle={{ fontSize: 48, fontWeight: 700, color: '#faad14' }}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title={<span><GiftOutlined /> 积分获取规则</span>} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', height: '100%' }}>
            <div style={{ lineHeight: 2.2 }}>
              <div><Tag color="orange">捐赠电脑</Tag> 每台 <strong style={{ color: '#fa8c16' }}>+100</strong> 积分</div>
              <div><Tag color="green">回收电脑</Tag> 每台 <strong style={{ color: '#52c41a' }}>+50</strong> 积分</div>
              <div><Tag color="blue">成功出售</Tag> 每台 <strong style={{ color: '#1890ff' }}>+30</strong> 积分</div>
              <div><Tag color="purple">每日登录</Tag> 每天 <strong style={{ color: '#722ed1' }}>+5</strong> 积分</div>
              <div style={{ marginTop: 8, color: '#999', fontSize: 12 }}>* 积分可用于兑换下方商品</div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 积分商城 */}
      <Card
        title={<span style={{ fontSize: 18, fontWeight: 600 }}><ShoppingOutlined /> 积分商城</span>}
        style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', marginBottom: 24 }}
      >
        <Row gutter={[16, 16]}>
          {rewards.map(item => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
              <Card
                hoverable
                cover={
                  <div style={{ height: 160, overflow: 'hidden' }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                }
                style={{ borderRadius: 10 }}
                bodyStyle={{ padding: '12px 16px' }}
              >
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.name}</div>
                <div style={{ color: '#999', fontSize: 12, marginBottom: 8 }}>{item.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#fa8c16', fontWeight: 700, fontSize: 16 }}>{item.points} 积分</span>
                  <Button
                    type="primary"
                    size="small"
                    disabled={totalPoints < item.points || item.stock <= 0}
                    onClick={() => handleRedeem(item)}
                    style={{ borderRadius: 6 }}
                  >
                    {item.stock <= 0 ? '已兑完' : '兑换'}
                  </Button>
                </div>
                <div style={{ color: '#999', fontSize: 11, marginTop: 4 }}>库存: {item.stock}</div>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* 积分记录 */}
      <Card
        title={<span style={{ fontSize: 18, fontWeight: 600 }}><HistoryOutlined /> 积分记录</span>}
        style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
      >
        <Table
          dataSource={history}
          columns={historyColumns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10, showTotal: (total) => `共 ${total} 条记录` }}
          locale={{ emptyText: '暂无积分记录，参与回收和捐赠活动即可获得积分' }}
        />
      </Card>

      {/* 兑换收货信息弹窗 */}
      <Modal
        title={<span><EnvironmentOutlined /> 填写收货信息</span>}
        open={redeemModalVisible}
        onCancel={() => { setRedeemModalVisible(false); setSelectedReward(null); }}
        onOk={handleConfirmRedeem}
        okText="确认兑换"
        cancelText="取消"
        width={500}
      >
        {selectedReward && (
          <div style={{ background: '#f6ffed', padding: '12px 16px', borderRadius: 8, marginBottom: 16 }}>
            <div style={{ fontWeight: 500 }}>兑换商品：{selectedReward.name}</div>
            <div style={{ color: '#fa8c16' }}>消耗积分：{selectedReward.points} 积分</div>
          </div>
        )}
        <Form form={redeemForm} layout="vertical">
          <Form.Item
            label="收货人姓名"
            name="receiverName"
            rules={[{ required: true, message: '请输入收货人姓名' }]}
          >
            <Input placeholder="请输入收货人姓名" />
          </Form.Item>
          <Form.Item
            label="联系电话"
            name="receiverPhone"
            rules={[{ required: true, message: '请输入联系电话' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' }]}
          >
            <Input placeholder="请输入手机号码" />
          </Form.Item>
          <Form.Item
            label="收货地址"
            name="receiverAddress"
            rules={[{ required: true, message: '请输入收货地址' }]}
          >
            <Input.TextArea rows={2} placeholder="请输入详细收货地址" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PointsPage;
