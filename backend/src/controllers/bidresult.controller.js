const bidResultService = require('../services/bidresult.service');

async function declareBidResult(req, res) {
  try {
    const { bidId } = req.params;
    const adminId = req.user.id;

    const result = await bidResultService.declareBidResult({ bidId, adminId });

    return res.status(201).json({
      message: 'Result declared successfully',
      data: result
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

async function getBidResult(req, res) {
  try {
    const { bidId } = req.params;

    const result = await bidResultService.getBidResult({ bidId });

    if (!result) {
      return res.json({ status: 'PENDING' });
    }

    return res.json({
      status: 'DECLARED',
      data: result
    });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

async function getUserBidResult(req, res) {
  try {
    const { bidId } = req.params;
    const userId = req.user.id;

    const result = await bidResultService.getUserBidResult({ bidId, userId });

    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      message: err.message || 'Internal server error'
    });
  }
}

module.exports = {
  declareBidResult,
  getBidResult,
  getUserBidResult
};
