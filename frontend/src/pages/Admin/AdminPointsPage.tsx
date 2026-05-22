import React, { useEffect, useState } from 'react';
import { Table, Card, Input, Button, Space, Modal, Form, Select, message, Tag } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { getUserList, adjustPoints } from '../../api/auth';
import './AdminPointsPage.css';

const { Option } = Select;

interface UserInfo {
  id: number;
  username: string;
  realName: string;
  role: string;
  phone: string;
  points: number;
  status: number;
}

const AdminPointsPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [keyword, setKeyword] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserInfo | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadUsers();
  }, [keyword]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const result = await getUserList({ keyword: keyword || undefined, current: 1, size: 100 });
      const allUsers = (result as any).records || [];
      setUsers(allUsers.filter((u: UserInfo) => u.role === 'USER'));
    } catch (error: any) {
      message.error(error.response?.data?.message || '加载用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustPoints = (user: UserInfo) => {
    setSelectedUser(user);
    form.resetFields();
    form.setFieldsValue({
      userId: user.id,
      username: user.username,
      currentPoints: user.points,
    });
    setIsModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await adjustPoints({
        userId: values.userId,
        operation: values.operation,
        points: values.points,
        reason: values.reason,
      });
      message.success('积分调整成功');
      setIsModalVisible(false);
      setSelectedUser(null);
      loadUsers();
    } catch (error: any) {
      message.error(error.response?.data?.message || '积分调整失败');
    }
  };

  const getRoleTag = (role: string) => {
    const roleMap: Record<string, { color: string; text: string }> = {
      ADMIN: { color: 'red', text: '管理员' },
      RECYCLER: { color: 'blue', text: '回收员' },
      USER: { color: 'green', text: '普通用户' }
    };
    const { color, text } = roleMap[role] || { color: 'default', text: role };
    return <Tag color={color}>{text}</Tag>;
  };

  const getStatusTag = (status: number) => {
    return status === 1 ? (
      <Tag color="success">正常</Tag>
    ) : (
      <Tag color="error">禁用</Tag>
    );
  };

  const columns = [
    {
      title: '用户名',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: '真实姓名',
      dataIndex: 'realName',
      key: 'realName',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 100,
      render: (role: string) => getRoleTag(role),
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '当前积分',
      dataIndex: 'points',
      key: 'points',
      width: 100,
      render: (points: number) => <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#fa8c16' }}>{points}</span>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: number) => getStatusTag(status),
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_: any, record: UserInfo) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleAdjustPoints(record)}
          >
            调整积分
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="admin-points-page">
      <Card title="积分管理">
        <Space style={{ marginBottom: 16 }}>
          <Input
            placeholder="搜索用户名、真实姓名、手机号"
            allowClear
            style={{ width: 300 }}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            prefix={<SearchOutlined />}
          />
        </Space>

        <Table
          dataSource={users}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
        />
      </Card>

      <Modal
        title={`调整积分 - ${selectedUser?.realName}`}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setIsModalVisible(false);
          setSelectedUser(null);
        }}
        okText="确认"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="userId" hidden>
            <Input />
          </Form.Item>
          <Form.Item label="用户名">
            <Input value={selectedUser?.username} disabled />
          </Form.Item>
          <Form.Item label="当前积分">
            <Input value={selectedUser?.points} disabled />
          </Form.Item>
          <Form.Item
            name="operation"
            label="操作类型"
            rules={[{ required: true, message: '请选择操作类型' }]}
          >
            <Select placeholder="请选择操作类型">
              <Option value="ADD">增加积分</Option>
              <Option value="SUBTRACT">减少积分</Option>
              <Option value="SET">设置积分</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="points"
            label="积分数量"
            rules={[{ required: true, message: '请输入积分数量' }]}
          >
            <Input type="number" placeholder="请输入积分数量" min={1} />
          </Form.Item>
          <Form.Item
            name="reason"
            label="调整原因"
            rules={[{ required: true, message: '请输入调整原因' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入调整原因" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPointsPage;