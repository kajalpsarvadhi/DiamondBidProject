import api from './axios';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: 'ADMIN' | 'USER';
  };
}

export const loginApi = async (data: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  const res = await api.post('/auth/login', data);
  return res.data;
};
