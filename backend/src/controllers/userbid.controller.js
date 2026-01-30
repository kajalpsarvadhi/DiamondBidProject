'use strict';

const userBidService = require('../services/userbid.service');

async function placeOrEditBid(req, res) {
  try {
    const { bidId } = req.params;
    const { amount } = req.body;
    const userId = req.user.id;

    // 1️⃣ Basic request validation only
    if (amount == null || isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Invalid bid amount' });
    }

    // 2️⃣ Call service (ALL logic inside)
    const bid = await userBidService.placeUserBid({
      bidId,
      userId,
      bidAmount: amount
    });

    return res.status(201).json({
      message: 'Bid placed successfully',
      data: bid
    });

  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

async function getBidHistory(req, res) {
  try {
    const { bidId } = req.params;
    const userId = req.user.id;

    const history = await userBidService.getUserBidHistory({ bidId, userId });

    return res.json({ data: history });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

async function getUserBids(req, res) {
  try {
    const { bidId } = req.params;
    const userId = req.user.id;

    const bids = await userBidService.getUserBidsForBid({ bidId, userId });

    return res.json({ data: bids });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

module.exports = {
  placeOrEditBid,
  getBidHistory,
  getUserBids
};
