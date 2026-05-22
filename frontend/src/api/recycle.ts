import request from '../utils/request';

export interface RecycleRequest {
  computerId: number;
  recycleType: string;
  contactName: string;
  contactPhone: string;
  pickupAddress: string;
  preferredTime?: string;
}

export interface RecycleRequestVO {
  id: number;
  userId: number;
  computerId: number;
  computerTitle?: string;
  recycleMethod: string;
  pickupAddress?: string;
  contactName: string;
  contactPhone: string;
  appointmentTime?: string;
  notes?: string;
  status: string;
  evaluationResult?: string;
  actualPrice?: number;
  createdAt: string;
}

// 创建回收申请
export const createRecycleRequest = (data: RecycleRequest) => {
  return request.post('/recycle', data);
};

// 查询回收申请列表
export const getRecycleList = (params: any) => {
  return request.get('/recycle/list', { params });
};

// 获取我的回收申请
export const getMyRecycleRequests = (current = 1, size = 10) => {
  return request.get('/recycle/my', { params: { current, size } });
};

// 处理回收申请
export const handleRecycleRequest = (id: number, status: string, comment: string, trackingNumber?: string) => {
  return request.post(`/recycle/${id}/handle`, { status, comment, trackingNumber });
};
