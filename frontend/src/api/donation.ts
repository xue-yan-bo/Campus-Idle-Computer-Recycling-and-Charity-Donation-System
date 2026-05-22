import request from '../utils/request';

export interface DonationRequest {
  computerId: number;
  recipientName: string;
  recipientOrg: string;
  recipientContact: string;
  deliveryAddress: string;
}

// 创建捐赠申请
export const createDonationRequest = (data: DonationRequest) => {
  return request.post('/donation', data);
};

// 查询捐赠申请列表
export const getDonationList = (params: any) => {
  return request.get('/donation/list', { params });
};

// 获取我的捐赠申请
export const getMyDonationRequests = (current = 1, size = 10) => {
  return request.get('/donation/my', { params: { current, size } });
};

// 处理捐赠申请
export const handleDonationRequest = (id: number, status: string, comment: string, trackingNumber?: string) => {
  return request.post(`/donation/${id}/handle`, { status, comment, trackingNumber });
};
