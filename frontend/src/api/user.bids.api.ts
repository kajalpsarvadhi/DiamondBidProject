import api from './axios';

export interface ActiveBid {
  id: string;
  base_bid_price: number;
  start_epoch: number;
  end_epoch: number;
  status: 'ACTIVE';
  diamond: {
    diamond_code: string;
    name: string;
    carat_weight: number;
    color: string;
    clarity: string;
    cut: string;
    base_price: number;
  };
}

// Get ACTIVE bids
export const getActiveBidsApi = async (): Promise<ActiveBid[]> => {
  const res = await api.get('/user/bids/active');
  return res.data.data ?? res.data;
};

// Place bid
export const placeBidApi = async (
  bidId: string,
  bidAmount: number
) => {
  return api.post(`/user/bids/${bidId}/place`, {
    amount: bidAmount
  });
};

// Get bid result
export const getBidResultApi = async (bidId: string) => {
  const res = await api.get(`/user/bids/${bidId}/result`);
  return res.data;
};

// Get bid history
export const getBidHistoryApi = async (bidId: string) => {
  const res = await api.get(`/user/bids/${bidId}/history`);
  return res.data.data ?? res.data;
};

// Get user bids for a bid
export const getUserBidsApi = async (bidId: string) => {
  const res = await api.get(`/user/bids/${bidId}/my-bids`);
  return res.data.data ?? res.data;
};
