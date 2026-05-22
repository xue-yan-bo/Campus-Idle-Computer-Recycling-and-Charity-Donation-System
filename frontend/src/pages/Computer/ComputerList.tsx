import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Input, Select, Space, Tag, Image, message, Badge } from 'antd';
import { SearchOutlined, PlusOutlined, EyeOutlined, FireOutlined, DollarOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getComputerList, ComputerVO } from '../../api/computer';
import { addToCart, getCartCount } from '../../api/cart';

const { Search } = Input;
const { Option } = Select;

const ComputerList: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<ComputerVO[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [purpose, setPurpose] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getComputerList({
        keyword,
        purpose: purpose || undefined,
        auditStatus: 'APPROVED',
        current,
        size: pageSize,
      });
      setDataSource((response as any).records || []);
      setTotal((response as any).total || 0);
    } catch (error) {
      message.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [current, pageSize]);

  const columns = [
    {
      title: '图片',
      dataIndex: 'imageUrls',
      key: 'imageUrls',
      width: 100,
      render: (imageUrls: string[]) => (
        imageUrls && imageUrls.length > 0 ? (
          <img 
            src={imageUrls[0]} 
            width={80} 
            height={80} 
            style={{ 
              objectFit: 'cover', 
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => (e.target as HTMLImageElement).style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => (e.target as HTMLImageElement).style.transform = 'scale(1)'}
            onError={(e) => {
              (e.target as HTMLImageElement).onerror = null;
              (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="%23f0f2f5"/><text x="40" y="40" font-family="Arial" font-size="12" fill="%23999" text-anchor="middle" dominant-baseline="middle">💻 电脑图片</text></svg>';
            }}
            alt="电脑图片"
          />
        ) : (
          <div style={{ width: 80, height: 80, background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px', color: '#999', fontSize: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            暂无图片
          </div>
        )
      ),
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
      render: (title: string) => (
        <span style={{ fontWeight: 500, color: '#1890ff', cursor: 'pointer' }}>
          {title}
        </span>
      ),
    },
    {
      title: '品牌',
      dataIndex: 'brand',
      key: 'brand',
      width: 100,
    },
    {
      title: '配置',
      key: 'config',
      width: 220,
      render: (record: ComputerVO) => (
        <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
          <div style={{ color: '#666' }}>
            <span style={{ color: '#1890ff', fontWeight: 500 }}>CPU:</span> {record.cpu || '-'}
          </div>
          <div style={{ color: '#666' }}>
            <span style={{ color: '#52c41a', fontWeight: 500 }}>内存:</span> {record.memory || '-'}
          </div>
          <div style={{ color: '#666' }}>
            <span style={{ color: '#fa8c16', fontWeight: 500 }}>硬盘:</span> {record.hardDisk || '-'}
          </div>
        </div>
      ),
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number, record: ComputerVO) => {
        if (record.purpose === 'DONATE') {
          return <span style={{ color: '#999' }}>-</span>;
        }
        return price ? (
          <span style={{ color: '#f5222d', fontSize: '16px', fontWeight: 600 }}>
            <DollarOutlined style={{ fontSize: '14px' }} /> {price}
          </span>
        ) : (
          <span style={{ color: '#999' }}>面议</span>
        );
      },
    },
    {
      title: '用途',
      dataIndex: 'purpose',
      key: 'purpose',
      width: 100,
      render: (purpose: string) => {
        const colorMap: any = {
          'SELL': 'blue',
          'RECYCLE': 'green',
          'DONATE': 'orange',
        };
        const textMap: any = {
          'SELL': '出售',
          'RECYCLE': '回收',
          'DONATE': '捐赠',
        };
        return (
          <Tag 
            color={colorMap[purpose]} 
            style={{ 
              borderRadius: '12px', 
              padding: '2px 12px',
              fontWeight: 500
            }}
          >
            {textMap[purpose] || purpose}
          </Tag>
        );
      },
    },
    {
      title: '浏览',
      dataIndex: 'viewCount',
      key: 'viewCount',
      width: 100,
      render: (viewCount: number) => (
        <Badge 
          count={viewCount} 
          showZero 
          style={{ backgroundColor: '#52c41a' }}
          overflowCount={999}
        >
          <FireOutlined style={{ fontSize: '18px', color: '#ff4d4f' }} />
        </Badge>
      ),
    },
    {
      title: '发布人',
      dataIndex: 'realName',
      key: 'realName',
      width: 100,
      render: (realName: string) => (
        <span style={{ color: '#666', fontWeight: 500 }}>{realName}</span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (record: ComputerVO) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/computers/${record.id}`)}
            style={{ borderRadius: '6px' }}
          >
            查看
          </Button>
          {record.purpose === 'SELL' && (
            <Button
              type="default"
              size="small"
              icon={<ShoppingCartOutlined />}
              onClick={() => handleAddToCart(record)}
              style={{ borderRadius: '6px', color: '#fa8c16', borderColor: '#fa8c16' }}
            >
              加购
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const handleAddToCart = async (computer: ComputerVO) => {
    try {
      await addToCart(computer.id);
      message.success(`"${computer.title}" 已加入购物车`);
    } catch (error: any) {
      message.error(error.response?.data?.message || '加入购物车失败');
    }
  };

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Card 
        style={{ 
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}
        title={
          <div style={{ fontSize: '18px', fontWeight: 600, color: '#262626' }}>
            💻 电脑列表
          </div>
        }
      >
        <Space style={{ marginBottom: 20, flexWrap: 'wrap' }}>
          <Search
            placeholder="🔍 搜索标题、品牌、型号"
            allowClear
            style={{ width: 320, borderRadius: '8px' }}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onSearch={fetchData}
            size="large"
          />
          <Select
            placeholder="📋 选择用途"
            allowClear
            style={{ width: 160 }}
            value={purpose}
            onChange={(value) => setPurpose(value)}
            size="large"
          >
            <Option value="SELL">💰 出售</Option>
            <Option value="RECYCLE">♻️ 回收</Option>
            <Option value="DONATE">❤️ 捐赠</Option>
          </Select>
          <Button 
            type="primary" 
            icon={<SearchOutlined />} 
            onClick={fetchData}
            size="large"
            style={{ borderRadius: '8px' }}
          >
            搜索
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={() => navigate('/computers/publish')}
            size="large"
            style={{ 
              borderRadius: '8px',
              background: '#f0f2f5', color: '#333',
              border: 'none'
            }}
          >
            发布电脑
          </Button>
        </Space>

        <Table
          loading={loading}
          dataSource={dataSource}
          columns={columns}
          rowKey="id"
          style={{ marginTop: '20px' }}
          rowClassName={() => 'table-row-hover'}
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
          .table-row-hover:hover {
            background-color: #f5f7fa !important;
            transition: background-color 0.3s ease;
          }
          .ant-table-thead > tr > th {
            background: #f0f2f5;
            color: white !important;
            font-weight: 600 !important;
          }
        `}</style>
      </Card>
    </div>
  );
};

export default ComputerList;
