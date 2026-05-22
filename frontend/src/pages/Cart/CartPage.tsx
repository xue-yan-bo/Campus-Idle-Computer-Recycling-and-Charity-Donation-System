import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Space, message, Modal, Tag, Empty, Image, Form, Input } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined, PayCircleOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getCartList, removeFromCart, clearCart, checkoutFromCart, getCartCount } from '../../api/cart';

interface CartItem {
  id: number;
  computerId: number;
  computerTitle: string;
  brand: string;
  price: number;
  imageUrl: string;
  quantity: number;
  subtotal: number;
}

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [checkoutModalVisible, setCheckoutModalVisible] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();

  const selectedItems = items.filter(item => selectedRowKeys.includes(item.id));
  const selectedAmount = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const selectedCount = selectedItems.length;

  const fetchCart = async () => {
    setLoading(true);
    try {
      const result = await getCartList() as any;
      const cartItems = result?.items || [];
      setItems(cartItems);
      setTotalAmount(result?.totalAmount || 0);
      setTotalCount(result?.totalCount || 0);
      setSelectedRowKeys(cartItems.map((item: CartItem) => item.id));
    } catch (error: any) {
      message.error(error.response?.data?.message || '获取购物车失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (computerId: number) => {
    try {
      await removeFromCart(computerId);
      message.success('已从购物车移除');
      fetchCart();
    } catch (error: any) {
      message.error(error.response?.data?.message || '移除失败');
    }
  };

  const handleClear = async () => {
    Modal.confirm({
      title: '确认清空购物车？',
      content: '此操作不可恢复',
      onOk: async () => {
        try {
          await clearCart();
          message.success('购物车已清空');
          fetchCart();
        } catch (error: any) {
          message.error(error.response?.data?.message || '清空失败');
        }
      }
    });
  };

  const handleCheckout = async () => {
    if (selectedCount === 0) {
      message.warning('请先选择要结算的商品');
      return;
    }
    setCheckoutModalVisible(true);
  };

  const handleConfirmCheckout = async () => {
    try {
      await form.validateFields();
      setCheckoutLoading(true);
      const computerIds = selectedItems.map(item => item.computerId);
      const orderIds = await checkoutFromCart(computerIds) as any;
      if (orderIds && orderIds.length > 0) {
        message.success(`结算成功，已生成 ${orderIds.length} 个订单`);
        setCheckoutModalVisible(false);
        navigate(`/payment/${orderIds[0]}`);
      } else {
        message.warning('没有可结算的订单');
        fetchCart();
      }
    } catch (error: any) {
      if (error.errorFields) return;
      message.error(error.response?.data?.message || '结算失败');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const columns = [
    {
      title: '商品图片',
      dataIndex: 'imageUrl',
      key: 'imageUrl',
      width: 120,
      render: (imageUrl: string) => (
        imageUrl ? (
          <Image width={80} height={80} src={imageUrl} style={{ objectFit: 'cover', borderRadius: 8 }} />
        ) : (
          <div style={{ width: 80, height: 80, background: '#f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, color: '#999' }}>
            暂无图片
          </div>
        )
      ),
    },
    {
      title: '商品名称',
      dataIndex: 'computerTitle',
      key: 'computerTitle',
      render: (title: string) => <span style={{ fontWeight: 500 }}>{title}</span>,
    },
    {
      title: '品牌',
      dataIndex: 'brand',
      key: 'brand',
      width: 100,
    },
    {
      title: '单价',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number) => (
        <span style={{ color: '#f5222d', fontWeight: 600 }}>¥{price}</span>
      ),
    },
    {
      title: '小计',
      dataIndex: 'subtotal',
      key: 'subtotal',
      width: 120,
      render: (subtotal: number) => (
        <span style={{ color: '#f5222d', fontWeight: 600, fontSize: 16 }}>¥{subtotal}</span>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_: any, record: CartItem) => (
        <Button
          type="text"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => handleRemove(record.computerId)}
        >
          移除
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Card
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 18, fontWeight: 600 }}>🛒 我的购物车</span>
            {items.length > 0 && (
              <Button type="text" danger size="small" onClick={handleClear}>
                清空购物车
              </Button>
            )}
          </div>
        }
        extra={
          <Button type="primary" icon={<ShoppingCartOutlined />} onClick={() => navigate('/computers')}>
            继续购物
          </Button>
        }
      >
        {items.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="购物车空空如也"
          >
            <Button type="primary" onClick={() => navigate('/computers')}>
              去逛逛
            </Button>
          </Empty>
        ) : (
          <>
            <Table
              dataSource={items}
              columns={columns}
              rowKey="id"
              loading={loading}
              pagination={false}
              style={{ marginBottom: 20 }}
              rowSelection={{
                selectedRowKeys,
                onChange: (keys) => setSelectedRowKeys(keys),
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#fafafa', borderRadius: 8 }}>
              <div>
                <span style={{ fontSize: 14, color: '#666' }}>已选 </span>
                <span style={{ color: '#f5222d', fontWeight: 600, fontSize: 18 }}>{selectedCount}</span>
                <span style={{ fontSize: 14, color: '#666' }}> 件商品，合计：</span>
                <span style={{ color: '#f5222d', fontWeight: 600, fontSize: 24 }}>¥{selectedAmount}</span>
              </div>
              <Button
                type="primary"
                size="large"
                icon={<PayCircleOutlined />}
                style={{ background: '#f5222d', borderColor: '#f5222d', borderRadius: 8, padding: '0 40px', height: 48 }}
                onClick={handleCheckout}
              >
                结算
              </Button>
            </div>
          </>
        )}
      </Card>

      <Modal
        title={<span><EnvironmentOutlined /> 填写收货信息</span>}
        open={checkoutModalVisible}
        onCancel={() => setCheckoutModalVisible(false)}
        onOk={handleConfirmCheckout}
        confirmLoading={checkoutLoading}
        okText="确认结算"
        cancelText="取消"
        width={500}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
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
            <Input.TextArea rows={2} placeholder="请输入详细收货地址（如：XX省XX市XX区XX路XX号）" />
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input.TextArea rows={2} placeholder="选填，如有特殊要求请备注" />
          </Form.Item>
        </Form>
        <div style={{ background: '#fff7e6', padding: '12px 16px', borderRadius: 8, marginTop: 8 }}>
          <div style={{ color: '#fa8c16', fontWeight: 500, marginBottom: 4 }}>订单摘要</div>
          <div style={{ color: '#666' }}>共 {selectedCount} 件商品，合计：<span style={{ color: '#f5222d', fontWeight: 600 }}>¥{selectedAmount}</span></div>
        </div>
      </Modal>
    </div>
  );
};

export default CartPage;