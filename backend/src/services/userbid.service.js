'use strict';

const { Bid, UserBid, User } = require('../models');

exports.placeUserBid = async ({ bidId, userId, bidAmount }) => {
  const now = Date.now();

  // 1️⃣ Check if user is active
  const user = await User.findByPk(userId);
  if (!user || !user.is_active) {
    throw { statusCode: 403, message: 'User account is deactivated' };
  }

  // 2️⃣ Fetch bid
  const bid = await Bid.findByPk(bidId);
  if (!bid) {
    throw { statusCode: 404, message: 'Bid not found' };
  }

  // 3️⃣ Validate ACTIVE window
  if (now < bid.start_epoch || now > bid.end_epoch) {
    throw { statusCode: 400, message: 'Bid is not active' };
  }

  // 4️⃣ Validate base price
  if (bidAmount < bid.base_bid_price) {
    throw {
      statusCode: 400,
      message: `Bid amount must be at least ${bid.base_bid_price}`
    };
  }

  // 5️⃣ Insert new bid entry (each edit creates a new entry for history)
  return UserBid.create({
    bid_id: bidId,
    user_id: userId,
    bid_amount: bidAmount,
    bid_epoch: now
  });
};

exports.getUserBidHistory = async ({ bidId, userId }) => {
  const userBids = await UserBid.findAll({
    where: {
      bid_id: bidId,
      user_id: userId
    },
    order: [['created_at', 'ASC']],
    attributes: ['id', 'bid_amount', 'bid_epoch', 'created_at']
  });

  return userBids;
};

exports.getBidHistoryForUser = async ({ bidId, userId }) => {
  return this.getUserBidHistory({ bidId, userId });
};

exports.getAllBidsForBid = async ({ bidId }) => {
  const userBids = await UserBid.findAll({
    where: { bid_id: bidId },
    include: [
      {
        model: require('../models').User,
        attributes: ['id', 'name', 'email']
      }
    ],
    order: [['bid_amount', 'DESC'], ['created_at', 'ASC']],
    attributes: ['id', 'bid_amount', 'bid_epoch', 'created_at', 'user_id']
  });

  return userBids;
};

exports.getHighestBid = async ({ bidId }) => {
  const highestBid = await UserBid.findOne({
    where: { bid_id: bidId },
    include: [
      {
        model: require('../models').User,
        attributes: ['id', 'name', 'email']
      }
    ],
    order: [['bid_amount', 'DESC'], ['created_at', 'ASC']],
    attributes: ['id', 'bid_amount', 'bid_epoch', 'created_at', 'user_id']
  });

  return highestBid;
};

exports.getUserBidsForBid = async ({ bidId, userId }) => {
  const userBids = await UserBid.findAll({
    where: {
      bid_id: bidId,
      user_id: userId
    },
    order: [['created_at', 'DESC']],
    attributes: ['id', 'bid_amount', 'bid_epoch', 'created_at']
  });

  return userBids;
};
