import axios from 'axios';
import { getToken } from '../utils/auth';

const BASE_URL = '/api/order';

// 创建axios实例
const request = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      // 后端期望格式: Bearer <token>
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== 200) {
      return Promise.reject(new Error(res.message || '请求失败'));
    }
    return res.data;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export interface OrderVO {
  id: number;
  orderNo: string;
  userId: number;
  computerId: number;
  computerTitle?: string;
  computerImages?: string[];
  totalAmount: number;
  paymentStatus: 'UNPAID' | 'PAID';
  orderStatus: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  paidAt?: string;
  updatedAt: string;
}

export interface PaymentVO {
  id: number;
  paymentNo: string;
  orderId: number;
  userId: number;
  amount: number;
  paymentMethod: string;
  qrcodeUrl?: string;
  paidAt?: string;
  createdAt: string;
}

export const orderApi = {
  // 创建订单
  createOrder: async (computerId: number): Promise<number> => {
    return request.post(`?computerId=${computerId}`);
  },

  // 获取订单详情
  getOrderDetail: async (orderId: number): Promise<OrderVO> => {
    return request.get(`/${orderId}`);
  },

  // 我的订单列表
  getMyOrders: async (params?: {
    paymentStatus?: string;
    orderStatus?: string;
    current?: number;
    size?: number;
  }): Promise<any> => {
    return request.get('/my', { params });
  },

  // 模拟支付
  simulatePayment: async (orderId: number): Promise<PaymentVO> => {
    return request.post(`/${orderId}/pay`);
  },

  // 确认支付成功
  confirmPayment: async (orderId: number): Promise<void> => {
    return request.post(`/${orderId}/confirm`);
  }
};