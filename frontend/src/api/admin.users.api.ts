import api from './axios';

export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'USER';
  is_active: boolean;
}

// READ
export const getUsersApi = async (): Promise<User[]> => {
  const res = await api.get('/admin/users');
  return res.data;
};

// UPDATE (activate/deactivate)
export const toggleUserStatusApi = async (
  userId: string,
  isActive: boolean
) => {
  const res = await api.patch(`/admin/users/${userId}/status`, {
    is_active: isActive
  });
  return res.data;
};

// CREATE
export const createUserApi = async (data: {
    name: string;
  email: string;
  password: string;
  role: 'ADMIN' | 'USER';
}) => {
  return api.post('/admin/users', {
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role,
    is_active: true // optional but recommended
  });
};

// DELETE
export const deleteUserApi = async (userId: string) => {
  return api.delete(`/admin/users/${userId}`);
};
