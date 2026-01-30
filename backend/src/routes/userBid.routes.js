'use strict';

const express = require('express');
const router = express.Router();
const userBidController = require('../controllers/userbid.controller');
const bidController = require('../controllers/bid.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

// User routes
router.use(authMiddleware, roleMiddleware('USER'));

// Get active bids for users
router.get('/bids/active', bidController.getActiveBids);

router.post('/bids/:bidId/place', userBidController.placeOrEditBid);
router.get('/bids/:bidId/history', userBidController.getBidHistory);
router.get('/bids/:bidId/my-bids', userBidController.getUserBids);

// User bid result route
const bidResultController = require('../controllers/bidresult.controller');
router.get('/bids/:bidId/result', bidResultController.getUserBidResult);

module.exports = router;
