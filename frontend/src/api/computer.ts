import request from '../utils/request';

export interface ComputerDTO {
  title: string;
  brand?: string;
  model?: string;
  cpu?: string;
  memory?: string;
  hardDisk?: string;
  graphicsCard?: string;
  screenSize?: string;
  purchaseDate?: string;
  usageDuration?: string;
  appearanceCondition?: string;
  functionalStatus?: string;
  description?: string;
  deviceCondition?: string;
  donationTag?: number;
  price?: number;
  purpose: string;
  category?: string;
  imageUrls?: string[];
}

export interface ComputerVO extends ComputerDTO {
  id: number;
  userId: number;
  username: string;
  realName: string;
  status: string;
  auditStatus: string;
  auditComment?: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ComputerQuery {
  keyword?: string;
  brand?: string;
  purpose?: string;
  status?: string;
  auditStatus?: string;
  minPrice?: number;
  maxPrice?: number;
  userId?: number;
  current?: number;
  size?: number;
}

// 发布电脑信息
export const publishComputer = (data: ComputerDTO) => {
  return request.post('/computer', data);
};

// 更新电脑信息
export const updateComputer = (id: number, data: ComputerDTO) => {
  return request.put(`/computer/${id}`, data);
};

// 删除电脑信息
export const deleteComputer = (id: number) => {
  return request.delete(`/computer/${id}`);
};

// 查询电脑列表
export const getComputerList = (params: ComputerQuery) => {
  return request.get('/computer/list', { params });
};

// 获取电脑详情
export const getComputerDetail = (id: number): Promise<ComputerVO> => {
  return request.get(`/computer/${id}`);
};

// 审核电脑信息
export const auditComputer = (id: number, auditStatus: string, auditComment: string) => {
  return request.post(`/computer/${id}/audit`, { auditStatus, auditComment });
};

// 获取我的电脑列表
export const getMyComputers = (current = 1, size = 10) => {
  return request.get('/computer/my', { params: { current, size } });
};
