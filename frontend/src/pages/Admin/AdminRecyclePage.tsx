import React, { useEffect, useState } from 'react';
import { Table, Card, Select, Tag, message, Badge, Space } from 'antd';
import { getRecycleList, RecycleRequestVO } from '../../api/recycle';
import './AdminRecyclePage.css';

const { Option } = Select;

const AdminRecyclePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState<RecycleRequestVO[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  const [keyword, setKeyword] = useState('');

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
    return <span style={{ color }}>{text}</span>;
  };

  const columns = [
    {
      title: '电脑',
      dataIndex: 'computerTitle',
      key: 'computerTitle',
      ellipsis: true,
    },
    {
      title: '类型',
      dataIndex: 'computerPurpose',
      key: 'computerPurpose',
      width: 80,
      render: (purpose: string) => {
        const map: Record<string, { color: string; text: string }> = {
          SELL: { color: 'blue', text: '出售' },
          DONATE: { color: 'orange', text: '捐赠' },
          RECYCLE: { color: 'green', text: '回收' },
        };
        const { color, text } = map[purpose] || { color: 'default', text: purpose || '-' };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '联系人',
      dataIndex: 'contactName',
      key: 'contactName',
      width: 100,
    },
    {
      title: '回收价',
      dataIndex: 'actualPrice',
      key: 'actualPrice',
      width: 100,
      render: (price: number) => price ? <span style={{ color: '#fa8c16', fontWeight: 'bold' }}>¥{price}</span> : '-',
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone',
      width: 130,
    },
    {
      title: '回收方式',
      dataIndex: 'recycleMethod',
      key: 'recycleMethod',
      width: 100,
      render: (method: string) => method === 'PICKUP' ? '上门取件' : '自行送达',
    },
    {
      title: '预约时间',
      dataIndex: 'appointmentTime',
      key: 'appointmentTime',
      width: 170,
      render: (time: string) => time ? new Date(time).toLocaleString() : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => getStatusTag(status),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 170,
      render: (time: string) => new Date(time).toLocaleString(),
    },
  ];

  const pendingCount = requests.filter(r => r.status === 'PENDING').length;

  return (
    <div className="admin-recycle-page">
      <Card
        title={
          <Space>
            回收管理
            {pendingCount > 0 && (
              <Badge count={pendingCount} style={{ backgroundColor: '#ff4d4f' }} />
            )}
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
            <Option value="CANCELLED">已取消</Option>
          </Select>
        </Space>

        <Table
          dataSource={requests}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
          scroll={{ x: 1100 }}
        />
      </Card>
    </div>
  );
};

export default AdminRecyclePage;