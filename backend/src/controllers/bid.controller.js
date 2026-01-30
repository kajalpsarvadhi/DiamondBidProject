const bidService = require('../services/bid.service');
const userBidService = require('../services/userbid.service');

exports.createBid = async (req, res) => {
  try {
    const bid = await bidService.createBid(req.body, req.user.id);
    res.status(201).json(bid);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getBids = async (req, res) => {
  try {
    const bids = await bidService.getAllBids();
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBidById = async (req, res) => {
  try {
    const { bidId } = req.params;
    const bid = await bidService.getBidById(bidId);
    if (!bid) {
      return res.status(404).json({ message: 'Bid not found' });
    }
    res.json(bid);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBid = async (req, res) => {
  try {
    const { bidId } = req.params;
    const bid = await bidService.updateBid(bidId, req.body, req.user.id);
    res.json(bid);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBid = async (req, res) => {
  try {
    const { bidId } = req.params;
    await bidService.deleteBid(bidId);
    res.json({ message: 'Bid deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllBidsForBid = async (req, res) => {
  try {
    const { bidId } = req.params;
    const bids = await userBidService.getAllBidsForBid({ bidId });
    res.json({ data: bids });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

exports.getHighestBid = async (req, res) => {
  try {
    const { bidId } = req.params;
    const highestBid = await userBidService.getHighestBid({ bidId });
    res.json({ data: highestBid });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

exports.getActiveBids = async (req, res) => {
  try {
    const bids = await bidService.getActiveBids();
    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
