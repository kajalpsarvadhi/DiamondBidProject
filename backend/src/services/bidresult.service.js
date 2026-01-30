'use strict';

const { Bid, UserBid, BidResult, User } = require('../models');
const { Op } = require('sequelize');

exports.declareBidResult = async ({ bidId, adminId }) => {
  const now = Date.now();

  // 1️⃣ Fetch bid
  const bid = await Bid.findByPk(bidId);
  if (!bid) {
    throw { statusCode: 404, message: 'Bid not found' };
  }

  // 2️⃣ Check if bid has ended
  if (now < bid.end_epoch) {
    throw { statusCode: 400, message: 'Cannot declare result before bid end time' };
  }

  // 3️⃣ Check if result already declared
  const existingResult = await BidResult.findOne({ where: { bid_id: bidId } });
  if (existingResult) {
    throw { statusCode: 400, message: 'Result already declared for this bid' };
  }

  // 4️⃣ Find highest bid
  const highestBid = await UserBid.findOne({
    where: { bid_id: bidId },
    order: [['bid_amount', 'DESC'], ['created_at', 'ASC']],
    include: [
      {
        model: User,
        attributes: ['id', 'name', 'email']
      }
    ]
  });

  if (!highestBid) {
    throw { statusCode: 400, message: 'No bids found for this bid' };
  }

  // 5️⃣ Create bid result
  const result = await BidResult.create({
    bid_id: bidId,
    winner_user_id: highestBid.user_id,
    winning_bid_id: highestBid.id,
    winning_amount: highestBid.bid_amount,
    declared_at: new Date()
  });

  // 6️⃣ Return result with user details
  const resultWithUser = await BidResult.findByPk(result.id, {
    include: [
      {
        model: User,
        attributes: ['id', 'name', 'email']
      },
      {
        model: Bid,
        attributes: ['id', 'base_bid_price', 'start_time', 'end_time', 'status']
      }
    ]
  });

  return resultWithUser;
};

exports.getBidResult = async ({ bidId }) => {
  const result = await BidResult.findOne({
    where: { bid_id: bidId },
    include: [
      {
        model: User,
        attributes: ['id', 'name', 'email']
      },
      {
        model: Bid,
        attributes: ['id', 'base_bid_price', 'start_time', 'end_time', 'status']
      }
    ]
  });

  return result;
};

exports.getUserBidResult = async ({ bidId, userId }) => {
  const result = await BidResult.findOne({
    where: { bid_id: bidId },
    include: [
      {
        model: User,
        attributes: ['id', 'name', 'email']
      }
    ]
  });

  if (!result) {
    return { status: 'PENDING', isWinner: false };
  }

  return {
    status: 'DECLARED',
    isWinner: result.winner_user_id === userId,
    result: result
  };
};
