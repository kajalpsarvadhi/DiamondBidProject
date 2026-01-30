import api from './axios';

export interface Bid {
  id: string;
  diamond_id: string;
  base_bid_price: number;
  start_time: string;
  end_time: string;
  start_epoch: number;
  end_epoch: number;
  status: 'DRAFT' | 'ACTIVE' | 'CLOSED';
}

// READ
export const getBidsApi = async (): Promise<Bid[]> => {
  const res = await api.get('/admin/bids');
  return res.data.data ?? res.data;
};

// CREATE
export const createBidApi = async (data: {
  diamond_id: string;
  base_bid_price: number;
  start_time: string;
  end_time: string;
}) => {
  const startEpoch = new Date(data.start_time).getTime();
  const endEpoch = new Date(data.end_time).getTime();

  return api.post('/admin/bids', {
    ...data,
    start_epoch: startEpoch,
    end_epoch: endEpoch
  });
};

// UPDATE
export const updateBidApi = async (
  bidId: string,
  data: {
    diamond_id?: string;
    base_bid_price?: number;
    start_time?: string;
    end_time?: string;
  }
) => {
  return api.put(`/admin/bids/${bidId}`, data);
};

// DELETE (only if DRAFT)
export const deleteBidApi = async (bidId: string) => {
  return api.delete(`/admin/bids/${bidId}`);
};

// Get bid by ID
export const getBidByIdApi = async (bidId: string) => {
  const res = await api.get(`/admin/bids/${bidId}`);
  return res.data;
};

// Get all bids for a bid (admin view)
export const getAllBidsForBidApi = async (bidId: string) => {
  const res = await api.get(`/admin/bids/${bidId}/all-bids`);
  return res.data.data ?? res.data;
};

// Get highest bid
export const getHighestBidApi = async (bidId: string) => {
  const res = await api.get(`/admin/bids/${bidId}/highest-bid`);
  return res.data.data ?? res.data;
};

// Declare bid result
export const declareBidResultApi = async (bidId: string) => {
  const res = await api.post(`/admin/bids/${bidId}/declare-result`);
  return res.data;
};

// Get bid result (admin)
export const getBidResultApi = async (bidId: string) => {
  const res = await api.get(`/admin/bids/${bidId}/result`);
  return res.data;
};
