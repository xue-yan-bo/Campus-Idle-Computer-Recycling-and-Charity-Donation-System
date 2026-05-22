import React, { useState, useEffect } from 'react';
import { Card, Table, Tag, Button, Space, message, Badge, Statistic, Row, Col, Progress, Input, Select, Modal, Descriptions } from 'antd';
import { 
  EyeOutlined, 
  RollbackOutlined,
  HeartOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  TruckOutlined,
  GiftOutlined,
  SafetyCertificateOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { getMyDonationRequests, getDonationList } from '../../api/donation';
import { useAuthStore } from '../../store/authStore';

const { Search } = Input;

const DonationList: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeKeyword, setActiveKeyword] = useState(''); // 实际用于查询的关键词
  const [detailVisible, setDetailVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<any>(null);
  const { userInfo } = useAuthStore();

  useEffect(() => {
    fetchData();
  }, [current, pageSize, activeKeyword]); // 添加activeKeyword作为依赖

  const fetchData = async () => {
    setLoading(true);
    try {
      // 管理员查看所有数据，普通用户只看自己的数据
      const response = userInfo?.role === 'ADMIN'
        ? await getDonationList({ current, size: pageSize, keyword: activeKeyword })
        : await getMyDonationRequests(current, pageSize);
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
    approved: dataSource.filter((item: any) => item.status === 'APPROVED' || item.status === 'SHIPPED').length,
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
      title: '捐赠对象',
      key: 'target',
      width: 220,
      render: (record: any) => (
        <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
          <div style={{ color: '#666', marginBottom: '4px' }}>
            <TeamOutlined style={{ color: '#1890ff', marginRight: '6px' }} />
            <span style={{ fontWeight: 500 }}>{record.donationTarget || '贫困学生'}</span>
          </div>
          <div style={{ color: '#999', fontSize: '12px' }}>
            <GiftOutlined style={{ marginRight: '6px' }} />
            {record.targetType === 'STUDENT' ? '个人' : record.targetType === 'SCHOOL' ? '学校' : '其他机构'}
          </div>
        </div>
      ),
    },
    {
      title: '联系方式',
      dataIndex: 'targetContact',
      key: 'targetContact',
      width: 150,
      render: (contact: string) => contact ? (
        <div style={{ color: '#666', fontSize: '13px' }}>
          <PhoneOutlined style={{ color: '#52c41a', marginRight: '6px' }} />
          {contact}
        </div>
      ) : '-',
    },
    {
      title: '配送地址',
      dataIndex: 'targetAddress',
      key: 'targetAddress',
      ellipsis: true,
      width: 220,
      render: (address: string) => address ? (
        <div style={{ color: '#666', fontSize: '13px' }}>
          <EnvironmentOutlined style={{ color: '#fa8c16', marginRight: '6px' }} />
          {address}
        </div>
      ) : '-',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      render: (status: string) => {
        const statusMap: any = {
          'PENDING': { 
            text: '待审核', 
            color: '#faad14',
            icon: <ClockCircleOutlined />,
            progress: 25
          },
          'APPROVED': { 
            text: '已通过', 
            color: '#1890ff',
            icon: <SafetyCertificateOutlined />,
            progress: 50
          },
          'SHIPPED': { 
            text: '配送中', 
            color: '#13c2c2',
            icon: <TruckOutlined />,
            progress: 75
          },
          'COMPLETED': { 
            text: '已完成', 
            color: '#52c41a',
            icon: <CheckCircleOutlined />,
            progress: 100
          },
          'REJECTED': { 
            text: '已拒绝', 
            color: '#ff4d4f',
            icon: <CloseCircleOutlined />,
            progress: 0
          },
        };
        const config = statusMap[status] || { text: status, color: '#999', progress: 0 };
        return (
          <div>
            <Badge 
              status={status === 'COMPLETED' ? 'success' : status === 'SHIPPED' ? 'processing' : 'default'}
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
            <Progress 
              percent={config.progress} 
              size="small" 
              strokeColor={config.color}
              showInfo={false}
              style={{ marginTop: '4px' }}
            />
          </div>
        );
      },
    },
    {
      title: '物流信息',
      dataIndex: 'trackingNumber',
      key: 'trackingNumber',
      width: 160,
      render: (text: string) => text ? (
        <div style={{ 
          padding: '4px 8px',
          background: '#f0f5ff',
          borderRadius: '6px',
          color: '#1890ff',
          fontSize: '12px',
          fontFamily: 'monospace'
        }}>
          <TruckOutlined style={{ marginRight: '4px' }} />
          {text}
        </div>
      ) : (
        <span style={{ color: '#999' }}>暂无</span>
      ),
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
            onClick={() => { setCurrentRecord(record); setDetailVisible(true); }}
          >
            详情
          </Button>
          {record.status === 'PENDING' && (
            <Button 
              danger
              size="small"
              icon={<RollbackOutlined />}
              style={{ borderRadius: '6px' }}
            >
              撤回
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
              title={<span style={{ color: '#8b4513', fontWeight: 500 }}>待审核</span>}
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
              title={<span style={{ color: '#0050b3', fontWeight: 500 }}>进行中</span>}
              value={stats.approved}
              prefix={<TruckOutlined style={{ color: '#1890ff' }} />}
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
              title={<span style={{ color: '#531dab', fontWeight: 500 }}>已完成</span>}
              value={stats.completed}
              prefix={<HeartOutlined style={{ color: '#eb2f96' }} />}
              valueStyle={{ color: '#eb2f96', fontWeight: 700 }}
              suffix="个"
            />
          </Card>
        </Col>
      </Row>

      {/* 主表格 */}
      <Card 
        title={
          <div style={{ fontSize: '18px', fontWeight: 600, color: '#262626' }}>
            ❤️ {userInfo?.role === 'ADMIN' ? '捐赠管理' : '我的捐赠申请'}
          </div>
        }
        extra={
          <div style={{ 
            padding: '8px 16px',
            background: '#f0f2f5',
            color: 'white',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 500
          }}>
            <HeartOutlined style={{ marginRight: '6px' }} />
            传递爱心，温暖他人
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
              placeholder="🔍 搜索捐赠对象、联系方式、配送地址"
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
          scroll={{ x: 1300 }}
          rowClassName={() => 'donation-table-row'}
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
          .donation-table-row:hover {
            background-color: #fff7f0 !important;
            transition: background-color 0.3s ease;
          }
          .ant-table-thead > tr > th {
            background: '#f0f2f5';
            color: white !important;
            font-weight: 600 !important;
          }
        `}</style>
      </Card>

      <Modal
        title="捐赠详情"
        open={detailVisible}
        onCancel={() => setDetailVisible(false)}
        footer={<Button onClick={() => setDetailVisible(false)}>关闭</Button>}
        width={600}
      >
        {currentRecord && (
          <Descriptions bordered column={1} size="middle">
            <Descriptions.Item label="电脑名称">{currentRecord.computerTitle || '未知'}</Descriptions.Item>
            <Descriptions.Item label="捐赠对象">{currentRecord.donationTarget || '-'}</Descriptions.Item>
            <Descriptions.Item label="对象类型">
              {currentRecord.targetType === 'STUDENT' ? '个人' : currentRecord.targetType === 'SCHOOL' ? '学校' : '其他机构'}
            </Descriptions.Item>
            <Descriptions.Item label="联系方式">{currentRecord.targetContact || '-'}</Descriptions.Item>
            <Descriptions.Item label="配送地址">{currentRecord.targetAddress || '-'}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={
                currentRecord.status === 'PENDING' ? 'orange' :
                currentRecord.status === 'APPROVED' ? 'blue' :
                currentRecord.status === 'SHIPPED' ? 'cyan' :
                currentRecord.status === 'COMPLETED' ? 'green' : 'red'
              }>
                {currentRecord.status === 'PENDING' ? '待审核' :
                 currentRecord.status === 'APPROVED' ? '已通过' :
                 currentRecord.status === 'SHIPPED' ? '配送中' :
                 currentRecord.status === 'COMPLETED' ? '已完成' : '已拒绝'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="物流单号">{currentRecord.trackingNumber || '暂无'}</Descriptions.Item>
            <Descriptions.Item label="创建时间">
              {currentRecord.createdAt ? new Date(currentRecord.createdAt).toLocaleString('zh-CN') : '-'}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default DonationList;
