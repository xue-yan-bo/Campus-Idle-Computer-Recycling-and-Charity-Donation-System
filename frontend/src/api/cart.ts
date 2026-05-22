import request from '../utils/request';

export interface CartItem {
  id: number;
  computerId: number;
  computerTitle: string;
  brand: string;
  price: number;
  imageUrl: string;
  quantity: number;
  subtotal: number;
}

export interface CartListVO {
  items: CartItem[];
  totalAmount: number;
  totalCount: number;
}

// 加入购物车
export const addToCart = (computerId: number) => {
  return request.post('/cart/add', null, { params: { computerId } });
};

// 从购物车移除
export const removeFromCart = (computerId: number) => {
  return request.post('/cart/remove', null, { params: { computerId } });
};

// 清空购物车
export const clearCart = () => {
  return request.post('/cart/clear');
};

// 获取购物车列表
export const getCartList = () => {
  return request.get<any, CartListVO>('/cart/list');
};

// 获取购物车数量
export const getCartCount = () => {
  return request.get<any, { count: number }>('/cart/count');
};

// 购物车结算（支持选择性结算）
export const checkoutFromCart = (computerIds?: number[]) => {
  return request.post<any, number[]>('/order/checkout', computerIds);
};

// 创建订单
export const createOrder = (computerId: number) => {
  return request.post('/order', null, { params: { computerId } });
};

// 获取订单列表
export const getMyOrders = (params?: {
  paymentStatus?: string;
  orderStatus?: string;
  current?: number;
  size?: number;
}) => {
  return request.get('/order/my', { params });
};

// 获取订单详情
export const getOrderDetail = (orderId: number) => {
  return request.get(`/order/${orderId}`);
};

// 模拟支付
export const simulatePayment = (orderId: number) => {
  return request.post(`/order/${orderId}/pay`);
};

// 确认支付
export const confirmPayment = (orderId: number) => {
  return request.post(`/order/${orderId}/confirm`);
};