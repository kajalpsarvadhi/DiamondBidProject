import api from './axios';

export interface Diamond {
  id: string;
  diamond_code: string;
  name: string;
  carat_weight: number;
  color: 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J';
  clarity: 'IF' | 'VVS1' | 'VVS2' | 'VS1' | 'VS2' | 'SI1' | 'SI2';
  cut: 'EXCELLENT' | 'VERY_GOOD' | 'GOOD' | 'FAIR';
  base_price: number;
  is_active: boolean;
}

// READ
export const getDiamondsApi = async (): Promise<Diamond[]> => {
  const res = await api.get('/admin/diamonds');
  return res.data.data ?? res.data;
};

// CREATE
export const createDiamondApi = async (data: {
  diamond_code: string;
  name: string;
  carat_weight: number;
  color: Diamond['color'];
  clarity: Diamond['clarity'];
  cut: Diamond['cut'];
  base_price: number;
}) => {
  return api.post('/admin/diamonds', {
    ...data,
    is_active: true
  });
};

// UPDATE STATUS
export const updateDiamondStatusApi = async (
  id: string,
  isActive: boolean
) => {
  const res = await api.patch(`/admin/diamonds/${id}/status`, {
    is_active: isActive
  });
  return res.data;
};
