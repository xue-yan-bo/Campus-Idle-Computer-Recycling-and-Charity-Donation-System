import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Button, Space, Modal, Form, Input, Image, message, Select } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getComputerList, auditComputer, ComputerVO } from '../../api/computer';
import './AdminAuditPage.css';

const { TextArea } = Input;
const { Option } = Select;

const AdminAuditPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [computers, setComputers] = useState<ComputerVO[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | undefined>('PENDING');
  const [auditingId, setAuditingId] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedComputer, setSelectedComputer] = useState<ComputerVO | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadComputers();
  }, [statusFilter]);

  const loadComputers = async () => {
    setLoading(true);
    try {
      const result = await getComputerList({
        auditStatus: statusFilter,
        current: 1,
        size: 100
      });
      setComputers((result as any).records || []);
    } catch (error: any) {
      message.error(error.response?.data?.message || '加载电脑列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAudit = (computer: ComputerVO) => {
    setAuditingId(computer.id);
    setSelectedComputer(computer);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await auditComputer(auditingId!, values.auditStatus, values.auditComment);
      message.success('审核成功');
      setIsModalVisible(false);
      setAuditingId(null);
      setSelectedComputer(null);
      loadComputers();
    } catch (error: any) {
      message.error(error.response?.data?.message || '审核失败');
    }
  };

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      PENDING: { color: 'orange', text: '待审核' },
      APPROVED: { color: 'green', text: '已通过' },
      REJECTED: { color: 'red', text: '已拒绝' }
    };
    const { color, text } = statusMap[status] || { color: 'default', text: status };
    return <Tag color={color}>{text}</Tag>;
  };

  const getPurposeTag = (purpose: string) => {
    const purposeMap: Record<string, { color: string; text: string }> = {
      SELL: { color: 'blue', text: '出售' },
      RECYCLE: { color: 'green', text: '回收' },
      DONATE: { color: 'orange', text: '捐赠' }
    };
    const { color, text } = purposeMap[purpose] || { color: 'default', text: purpose };
    return <Tag color={color}>{text}</Tag>;
  };

  const columns = [
    {
      title: '图片',
      dataIndex: 'imageUrls',
      key: 'imageUrls',
      width: 100,
      render: (imageUrls: string[]) =>
        imageUrls && imageUrls.length > 0 ? (
          <Image src={imageUrls[0]} width={60} height={60} style={{ objectFit: 'cover' }} />
        ) : (
          <span>-</span>
        )
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: '品牌/型号',
      key: 'brandModel',
      render: (record: ComputerVO) => `${record.brand || '-'} / ${record.model || '-'}`,
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      width: 100,
      render: (price: number) => price ? `¥${price}` : '-',
    },
    {
      title: '用途',
      dataIndex: 'purpose',
      key: 'purpose',
      width: 100,
      render: (purpose: string) => getPurposeTag(purpose),
    },
    {
      title: '审核状态',
      dataIndex: 'auditStatus',
      key: 'auditStatus',
      width: 100,
      render: (status: string) => getStatusTag(status),
    },
    {
      title: '发布人',
      dataIndex: 'realName',
      key: 'realName',
      width: 100,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      render: (time: string) => new Date(time).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: ComputerVO) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/computers/${record.id}`)}
          >
            查看
          </Button>
          {record.auditStatus === 'PENDING' && (
            <>
              <Button
                type="primary"
                size="small"
                icon={<CheckOutlined />}
                onClick={() => handleAudit(record)}
              >
                审核
              </Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="admin-audit-page">
      <Card title="电脑审核管理">
        <Space style={{ marginBottom: 16 }}>
          <Select
            placeholder="审核状态"
            allowClear
            style={{ width: 150 }}
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <Option value="PENDING">待审核</Option>
            <Option value="APPROVED">已通过</Option>
            <Option value="REJECTED">已拒绝</Option>
          </Select>
        </Space>

        <Table
          dataSource={computers}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={false}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Modal
        title={`审核电脑 - ${selectedComputer?.title}`}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setIsModalVisible(false);
          setAuditingId(null);
          setSelectedComputer(null);
        }}
        okText="确认"
        cancelText="取消"
        width={800}
      >
        {selectedComputer && (
          <>
            <div style={{ marginBottom: 16 }}>
              <strong>电脑配置：</strong>
              <p style={{ marginTop: 8, marginLeft: 16 }}>
                CPU: {selectedComputer.cpu || '-'} | 内存: {selectedComputer.memory || '-'} |
                硬盘: {selectedComputer.hardDisk || '-'} | 显卡: {selectedComputer.graphicsCard || '-'}
              </p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <strong>价格：</strong> {selectedComputer.price ? `¥${selectedComputer.price}` : '-'}
            </div>
            <div style={{ marginBottom: 16 }}>
              <strong>用途：</strong> {getPurposeTag(selectedComputer.purpose)}
            </div>
            <div style={{ marginBottom: 16 }}>
              <strong>详细描述：</strong>
              <p style={{ marginTop: 8, marginLeft: 16, maxHeight: 100, overflow: 'auto' }}>
                {selectedComputer.description || '暂无描述'}
              </p>
            </div>
            <Form form={form} layout="vertical">
              <Form.Item
                name="auditStatus"
                label="审核结果"
                rules={[{ required: true, message: '请选择审核结果' }]}
              >
                <Select placeholder="请选择审核结果">
                  <Option value="APPROVED">
                    <CheckOutlined style={{ color: '#52c41a' }} /> 通过
                  </Option>
                  <Option value="REJECTED">
                    <CloseOutlined style={{ color: '#ff4d4f' }} /> 拒绝
                  </Option>
                </Select>
              </Form.Item>
              <Form.Item
                name="auditComment"
                label="审核意见"
                rules={[{ required: true, message: '请输入审核意见' }]}
              >
                <TextArea rows={4} placeholder="请输入审核意见" />
              </Form.Item>
            </Form>
          </>
        )}
      </Modal>
    </div>
  );
};

export default AdminAuditPage;