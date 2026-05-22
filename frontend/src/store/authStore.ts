import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserInfo {
  id: number;
  username: string;
  realName: string;
  gender?: string;
  role: string;
  phone: string;
  email: string;
  college?: string;
  major?: string;
  studentId?: string;
  avatarUrl?: string;
  points: number;
}

interface AuthState {
  token: string | null;
  userInfo: UserInfo | null;
  setAuth: (token: string, userInfo: UserInfo) => void;
  clearAuth: () => void;
  updateUserInfo: (userInfo: UserInfo) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      userInfo: null,
      setAuth: (token, userInfo) => set({ token, userInfo }),
      clearAuth: () => set({ token: null, userInfo: null }),
      updateUserInfo: (userInfo) => set({ userInfo }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
