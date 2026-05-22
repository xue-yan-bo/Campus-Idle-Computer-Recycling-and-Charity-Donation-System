import React, { useState, useEffect } from 'react';
import { Card, Table, Tag, Button, Space, message, Badge, Statistic, Row, Col, Timeline, Input } from 'antd';
import { 
  EyeOutlined, 
  CloseCircleOutlined,
  ReconciliationOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  UserOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { getMyRecycleRequests, getRecycleList } from '../../api/recycle';
import { useAuthStore } from '../../store/authStore';

const { Search } = Input;

const RecycleList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeKeyword, setActiveKeyword] = useState(''); // 实际用于查询的关键词
  const { userInfo } = useAuthStore();

  useEffect(() => {
    fetchData();
  }, [current, pageSize, activeKeyword]); // 添加activeKeyword作为依赖

  const fetchData = async () => {
    setLoading(true);
    try {
      // 管理员查看所有数据，普通用户只看自己的数据
      const response = userInfo?.role === 'ADMIN' 
        ? await getRecycleList({ current, size: pageSize, keyword: activeKeyword })
        : await getMyRecycleRequests(current, pageSize);
      setDataSource((response as any).records || []);
      setTotal((response as any).total || 0);
    } catch (error) {
      message.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrent(1); // 重置到第一页
    setActiveKeyword(searchKeyword); // 更新实际查询的关键词，触发useEffect
  };

  // 统计数据
  const stats = {
    pending: dataSource.filter((item: any) => item.status === 'PENDING').length,
    processing: dataSource.filter((item: any) => item.status === 'PROCESSING' || item.status === 'APPROVED').length,
    completed: dataSource.filter((item: any) => item.status === 'COMPLETED').length,
  };

  const columns = [
    {
      dataIndex: 'computerTitle',
      key: 'computerTitle',
      width: 200,
      ellipsis: true,
      render: (computerTitle: string) => (
        <span style={{ color: '#1890ff', fontWeight: 500 }}>
          💻 {computerTitle || '未知电脑'}
        </span>
      ),
    },
    {
      title: '回收方式',
      dataIndex: 'recycleMethod',
      key: 'recycleMethod',
      width: 120,
      render: (method: string) => {
        const methodMap: any = {
          'PICKUP': '上门取件',
          'SELF_DELIVERY': '自行送达'
        };
        return (
          <Tag 
            icon={<ReconciliationOutlined />}
            color="cyan"
            style={{ borderRadius: '12px', padding: '4px 12px' }}
          >
            {methodMap[method] || method}
          </Tag>
        );
      },
    },
    {
      title: '联系信息',
      key: 'contact',
      width: 200,
      render: (record: any) => (
        <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
          <div style={{ color: '#666' }}>
            <UserOutlined style={{ color: '#1890ff', marginRight: '6px' }} />
            <span style={{ fontWeight: 500 }}>{record.contactName}</span>
          </div>
          <div style={{ color: '#666' }}>
            <PhoneOutlined style={{ color: '#52c41a', marginRight: '6px' }} />
            {record.contactPhone}
          </div>
        </div>
      ),
    },
    {
      title: '取件地址',
      dataIndex: 'pickupAddress',
      key: 'pickupAddress',
      ellipsis: true,
      width: 200,
      render: (address: string) => address ? (
        <div style={{ color: '#666' }}>
          <EnvironmentOutlined style={{ color: '#fa8c16', marginRight: '6px' }} />
          {address}
        </div>
      ) : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => {
        const statusMap: any = {
          'PENDING': { 
            text: '待处理', 
            color: '#faad14',
            icon: <ClockCircleOutlined />
          },
          'APPROVED': { 
            text: '已通过', 
            color: '#52c41a',
            icon: <CheckCircleOutlined />
          },
          'REJECTED': { 
            text: '已拒绝', 
            color: '#ff4d4f',
            icon: <CloseCircleOutlined />
          },
          'PROCESSING': { 
            text: '处理中', 
            color: '#1890ff',
            icon: <ReconciliationOutlined />
          },
          'COMPLETED': { 
            text: '已完成', 
            color: '#52c41a',
            icon: <CheckCircleOutlined />
          },
          'CANCELLED': { 
            text: '已取消', 
            color: '#ff4d4f',
            icon: <CloseCircleOutlined />
          },
        };
        const config = statusMap[status] || { text: status, color: '#999' };
        return (
          <Badge 
            status={status === 'COMPLETED' ? 'success' : status === 'PROCESSING' ? 'processing' : 'default'}
            text={
              <Tag 
                icon={config.icon}
                color={config.color}
                style={{ 
                  borderRadius: '12px', 
                  padding: '4px 12px',
                  fontWeight: 500,
                  border: 'none'
                }}
              >
                {config.text}
              </Tag>
            }
          />
        );
      },
    },
    {
      title: '预约时间',
      dataIndex: 'appointmentTime',
      key: 'appointmentTime',
      width: 160,
      render: (text: string) => text ? (
        <div style={{ color: '#666', fontSize: '13px' }}>
          <ClockCircleOutlined style={{ marginRight: '6px', color: '#1890ff' }} />
          {new Date(text).toLocaleString('zh-CN', { 
            month: '2-digit', 
            day: '2-digit', 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      ) : '-',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      render: (text: string) => (
        <div style={{ color: '#999', fontSize: '12px' }}>
          {new Date(text).toLocaleString('zh-CN', { 
            year: 'numeric',
            month: '2-digit', 
            day: '2-digit', 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (record: any) => (
        <Space>
          <Button 
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            style={{ borderRadius: '6px' }}
          >
            详情
          </Button>
          {record.status === 'PENDING' && (
            <Button 
              danger
              size="small"
              icon={<CloseCircleOutlined />}
              style={{ borderRadius: '6px' }}
            >
              取消
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={8}>
          <Card 
            style={{ 
              borderRadius: '12px',
              background: '#f0f2f5',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}
          >
            <Statistic
              title={<span style={{ color: '#8b4513', fontWeight: 500 }}>待处理</span>}
              value={stats.pending}
              prefix={<ClockCircleOutlined style={{ color: '#fa8c16' }} />}
              valueStyle={{ color: '#fa8c16', fontWeight: 700 }}
              suffix="个"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card 
            style={{ 
              borderRadius: '12px',
              background: '#f0f2f5',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}
          >
            <Statistic
              title={<span style={{ color: '#0050b3', fontWeight: 500 }}>处理中</span>}
              value={stats.processing}
              prefix={<ReconciliationOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff', fontWeight: 700 }}
              suffix="个"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card 
            style={{ 
              borderRadius: '12px',
              background: '#f0f2f5',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}
          >
            <Statistic
              title={<span style={{ color: '#135200', fontWeight: 500 }}>已完成</span>}
              value={stats.completed}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a', fontWeight: 700 }}
              suffix="个"
            />
          </Card>
        </Col>
      </Row>

      {/* 主表格 */}
      <Card 
        title={
          <div style={{ fontSize: '18px', fontWeight: 600, color: '#262626' }}>
            ♻️ {userInfo?.role === 'ADMIN' ? '回收管理' : '我的回收申请'}
          </div>
        }
        style={{ 
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}
      >
        {/* 搜索栏 */}
        {userInfo?.role === 'ADMIN' && (
          <Space style={{ marginBottom: 16 }} size="middle">
            <Search
              placeholder="🔍 搜索电脑ID、回收方式、联系人、联系电话"
              allowClear
              enterButton={
                <Button type="primary" icon={<SearchOutlined />}>
                  搜索
                </Button>
              }
              size="large"
              style={{ width: 500 }}
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onSearch={handleSearch}
            />
          </Space>
        )}
        <Table
          loading={loading}
          dataSource={dataSource}
          columns={columns}
          rowKey="id"
          scroll={{ x: 1200 }}
          rowClassName={() => 'recycle-table-row'}
          pagination={{
            current,
            pageSize,
            total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条记录`,
            onChange: (page, size) => {
              setCurrent(page);
              setPageSize(size);
            },
            style: { marginTop: '20px' }
          }}
        />
        <style>{`
          .recycle-table-row:hover {
            background-color: #f5f7fa !important;
            transition: background-color 0.3s ease;
          }
          .ant-table-thead > tr > th {
            background: '#f0f2f5';
            color: white !important;
            font-weight: 600 !important;
          }
        `}</style>
      </Card>
    </div>
  );
};

export default RecycleList;
