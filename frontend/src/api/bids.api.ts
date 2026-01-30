import api from './axios';

export const placeBid = (bidId: string, amount: number) =>
  api.post(`/user/bids/${bidId}/place`, { amount });
