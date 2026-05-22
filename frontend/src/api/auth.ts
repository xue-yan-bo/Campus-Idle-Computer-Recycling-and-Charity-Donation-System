import request from '../utils/request';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  realName: string;
  phone: string;
  email?: string;
  college?: string;
  major?: string;
  studentId?: string;
}

export interface LoginResponse {
  token: string;
  userInfo: any;
}

// 登录
export const login = (data: LoginRequest) => {
  return request.post<any, LoginResponse>('/auth/login', data);
};

// 注册
export const register = (data: RegisterRequest) => {
  return request.post('/auth/register', data);
};

// 退出登录
export const logout = () => {
  return request.post('/auth/logout');
};

// 获取用户信息
export const getUserInfo = () => {
  return request.get('/user/info');
};

// 更新用户信息
export const updateUserInfo = (data: any) => {
  return request.put('/user/info', data);
};

// 修改密码
export const changePassword = (data: { oldPassword: string; newPassword: string }) => {
  return request.put('/user/password', data);
};

// 管理员：获取用户列表
export const getUserList = (params?: { keyword?: string; current?: number; size?: number }) => {
  return request.get('/user/admin/list', { params });
};

// 管理员：调整用户积分
export const adjustPoints = (data: { userId: number; operation: string; points: number; reason: string }) => {
  return request.post('/user/admin/adjust-points', data);
};
