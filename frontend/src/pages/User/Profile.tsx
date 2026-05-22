import React, { useState, useEffect } from 'react';
import { Card, Descriptions, Tabs, Table, Tag, Button, Modal, Form, Input, Select, message } from 'antd';
import { EditOutlined, LockOutlined } from '@ant-design/icons';
import { useAuthStore } from '../../store/authStore';
import { getMyComputers } from '../../api/computer';
import { getMyRecycleRequests } from '../../api/recycle';
import { getMyDonationRequests } from '../../api/donation';
import request from '../../utils/request';

const { TabPane } = Tabs;

const Profile: React.FC = () => {
  const { userInfo, updateUserInfo } = useAuthStore();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [myComputers, setMyComputers] = useState([]);
  const [myRecycles, setMyRecycles] = useState([]);
  const [myDonations, setMyDonations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMyData();
  }, []);

  const fetchMyData = async () => {
    setLoading(true);
    try {
      const [computers, recycles, donations] = await Promise.all([
        getMyComputers(1, 10),
        getMyRecycleRequests(1, 10),
        getMyDonationRequests(1, 10),
      ]);
      setMyComputers((computers as any).records || []);
      setMyRecycles((recycles as any).records || []);
      setMyDonations((donations as any).records || []);
    } catch (error) {
      console.error('获取数据失败', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProfile = async (values: any) => {
    try {
      await request.put('/user/info', values);
      message.success('更新成功');
      setEditModalVisible(false);
      if (userInfo) {
        updateUserInfo({ ...userInfo, ...values });
      }
    } catch (error) {
      message.error('更新失败');
    }
  };

  const handleChangePassword = async (values: any) => {
    try {
      await request.post('/user/password', values);
      message.success('密码修改成功，请重新登录');
      passwordForm.resetFields();
      setPasswordModalVisible(false);
    } catch (error) {
      message.error('密码修改失败');
    }
  };

  const computerColumns = [
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '品牌', dataIndex: 'brand', key: 'brand' },
    {
      title: '状态',
      dataIndex: 'auditStatus',
      key: 'auditStatus',
      render: (status: string) => {
        const map: any = {
          PENDING: { text: '待审核', color: 'orange' },
          APPROVED: { text: '已通过', color: 'green' },
          REJECTED: { text: '已拒绝', color: 'red' },
        };
        return <Tag color={map[status]?.color}>{map[status]?.text}</Tag>;
      },
    },
    { title: '浏览次数', dataIndex: 'viewCount', key: 'viewCount' },
  ];

  const recycleColumns = [
    { title: '电脑名称', dataIndex: 'computerTitle', key: 'computerTitle', ellipsis: true },
    {
      title: '回收方式',
      dataIndex: 'recycleMethod',
      key: 'recycleMethod',
      render: (method: string) => method === 'PICKUP' ? '上门取件' : '自行送达',
    },
    { title: '联系人', dataIndex: 'contactName', key: 'contactName' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const map: any = {
          PENDING: { text: '待处理', color: 'orange' },
          PROCESSING: { text: '处理中', color: 'blue' },
          COMPLETED: { text: '已完成', color: 'green' },
          REJECTED: { text: '已拒绝', color: 'red' },
          CANCELLED: { text: '已取消', color: 'default' },
        };
        return <Tag color={map[status]?.color}>{map[status]?.text || status}</Tag>;
      },
    },
  ];

  const donationColumns = [
    { title: '电脑名称', dataIndex: 'computerTitle', key: 'computerTitle', ellipsis: true },
    { title: '捐赠对象', dataIndex: 'donationTarget', key: 'donationTarget' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const map: any = {
          PENDING: { text: '待处理', color: 'orange' },
          APPROVED: { text: '已通过', color: 'green' },
          SHIPPED: { text: '已发货', color: 'blue' },
          COMPLETED: { text: '已完成', color: 'green' },
          REJECTED: { text: '已拒绝', color: 'red' },
          CANCELLED: { text: '已取消', color: 'default' },
        };
        return <Tag color={map[status]?.color}>{map[status]?.text || status}</Tag>;
      },
    },
  ];

  return (
    <div>
      <Card
        title="个人信息"
        extra={
          <>
            <Button
              icon={<EditOutlined />}
              onClick={() => {
                form.setFieldsValue(userInfo);
                setEditModalVisible(true);
              }}
              style={{ marginRight: 8 }}
            >
              编辑资料
            </Button>
            <Button
              icon={<LockOutlined />}
              onClick={() => setPasswordModalVisible(true)}
            >
              修改密码
            </Button>
          </>
        }
      >
        <Descriptions bordered column={2}>
          <Descriptions.Item label="用户名">{userInfo?.username}</Descriptions.Item>
          <Descriptions.Item label="真实姓名">{userInfo?.realName || '-'}</Descriptions.Item>
          <Descriptions.Item label="性别">
            {userInfo?.gender === 'MALE' ? '男' : userInfo?.gender === 'FEMALE' ? '女' : '-'}
          </Descriptions.Item>
          <Descriptions.Item label="手机号">{userInfo?.phone}</Descriptions.Item>
          <Descriptions.Item label="邮箱">{userInfo?.email || '-'}</Descriptions.Item>
          <Descriptions.Item label="学院">{userInfo?.college || '-'}</Descriptions.Item>
          <Descriptions.Item label="专业">{userInfo?.major || '-'}</Descriptions.Item>
          <Descriptions.Item label="学号/工号">{userInfo?.studentId || '-'}</Descriptions.Item>
          <Descriptions.Item label="积分">{userInfo?.points || 0}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <Tabs defaultActiveKey="1">
          <TabPane tab="我的电脑" key="1">
            <Table
              loading={loading}
              dataSource={myComputers}
              columns={computerColumns}
              rowKey="id"
              pagination={false}
            />
          </TabPane>
          <TabPane tab="我的回收申请" key="2">
            <Table
              loading={loading}
              dataSource={myRecycles}
              columns={recycleColumns}
              rowKey="id"
              pagination={false}
            />
          </TabPane>
          <TabPane tab="我的捐赠申请" key="3">
            <Table
              loading={loading}
              dataSource={myDonations}
              columns={donationColumns}
              rowKey="id"
              pagination={false}
            />
          </TabPane>
        </Tabs>
      </Card>

      <Modal
        title="编辑个人资料"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleEditProfile}>
          <Form.Item label="真实姓名" name="realName">
            <Input />
          </Form.Item>
          <Form.Item label="性别" name="gender">
            <Select placeholder="请选择性别" allowClear>
              <Select.Option value="MALE">男</Select.Option>
              <Select.Option value="FEMALE">女</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="手机号" name="phone">
            <Input />
          </Form.Item>
          <Form.Item label="邮箱" name="email">
            <Input />
          </Form.Item>
          <Form.Item label="学院" name="college">
            <Input />
          </Form.Item>
          <Form.Item label="专业" name="major">
            <Input />
          </Form.Item>
          <Form.Item label="学号/工号" name="studentId">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="修改密码"
        open={passwordModalVisible}
        onCancel={() => setPasswordModalVisible(false)}
        onOk={() => passwordForm.submit()}
      >
        <Form form={passwordForm} layout="vertical" onFinish={handleChangePassword}>
          <Form.Item
            label="旧密码"
            name="oldPassword"
            rules={[{ required: true, message: '请输入旧密码' }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="新密码"
            name="newPassword"
            rules={[{ required: true, message: '请输入新密码' }]}
          >
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Profile;
