const { Bid, Diamond } = require('../models');
const { Op } = require('sequelize');

exports.createBid = async (data, adminId) => {
  const { diamond_id, base_bid_price, start_time, end_time } = data;

  const diamond = await Diamond.findByPk(diamond_id);
  if (!diamond || !diamond.is_active) {
    throw new Error('Invalid or inactive diamond');
  }

  // Convert once (IST / any TZ → absolute)
  const startEpoch = new Date(start_time).getTime();
  const endEpoch   = new Date(end_time).getTime();

  if (isNaN(startEpoch) || isNaN(endEpoch)) {
    throw new Error('Invalid date format');
  }

  if (startEpoch >= endEpoch) {
    throw new Error('End time must be after start time');
  }

  return Bid.create({
    diamond_id,
    base_bid_price,

    // 🔒 Logic fields (authoritative)
    start_epoch: startEpoch,
    end_epoch: endEpoch,

    // 👀 View-only fields (history / admin)
    start_time: new Date(start_time),
    end_time:   new Date(end_time),

    status: 'DRAFT',
    created_by: adminId
  });
};



exports.getAllBids = async () => {
  return Bid.findAll({
    include: [{ model: Diamond }]
  });
};

// Auto status updater (backend-controlled)
exports.updateBidStatuses = async () => {
  const now = Date.now();

  await Bid.update(
    { status: 'ACTIVE' },
    {
      where: {
        status: 'DRAFT',
        start_epoch: { [Op.lte]: now }
      }
    }
  );

  await Bid.update(
    { status: 'CLOSED' },
    {
      where: {
        status: 'ACTIVE',
        end_epoch: { [Op.lte]: now }
      }
    }
  );
};

exports.getBidById = async (bidId) => {
  return Bid.findByPk(bidId, {
    include: [{ model: require('../models').Diamond }]
  });
};

exports.getActiveBids = async () => {
  const now = Date.now();
  return Bid.findAll({
    where: {
      status: 'ACTIVE',
      start_epoch: { [Op.lte]: now },
      end_epoch: { [Op.gte]: now }
    },
    include: [{ 
      model: require('../models').Diamond,
      as: 'Diamond'
    }],
    order: [['end_time', 'ASC']]
  });
};

exports.updateBid = async (bidId, data, adminId) => {
  const bid = await Bid.findByPk(bidId);
  if (!bid) {
    throw new Error('Bid not found');
  }

  // Cannot edit after activation
  if (bid.status !== 'DRAFT') {
    throw new Error('Cannot edit bid after activation');
  }

  const { diamond_id, base_bid_price, start_time, end_time } = data;

  if (diamond_id) {
    const diamond = await require('../models').Diamond.findByPk(diamond_id);
    if (!diamond || !diamond.is_active) {
      throw new Error('Invalid or inactive diamond');
    }
    bid.diamond_id = diamond_id;
  }

  if (base_bid_price) {
    bid.base_bid_price = base_bid_price;
  }

  if (start_time) {
    const startEpoch = new Date(start_time).getTime();
    if (isNaN(startEpoch)) {
      throw new Error('Invalid start time format');
    }
    bid.start_time = new Date(start_time);
    bid.start_epoch = startEpoch;
  }

  if (end_time) {
    const endEpoch = new Date(end_time).getTime();
    if (isNaN(endEpoch)) {
      throw new Error('Invalid end time format');
    }
    bid.end_time = new Date(end_time);
    bid.end_epoch = endEpoch;
  }

  if (start_time && end_time) {
    if (bid.start_epoch >= bid.end_epoch) {
      throw new Error('End time must be after start time');
    }
  }

  await bid.save();
  return bid;
};

exports.deleteBid = async (bidId) => {
  const bid = await Bid.findByPk(bidId);
  if (!bid) {
    throw new Error('Bid not found');
  }

  // Cannot delete after activation
  if (bid.status !== 'DRAFT') {
    throw new Error('Cannot delete bid after activation');
  }

  await bid.destroy();
  return { message: 'Bid deleted successfully' };
};
