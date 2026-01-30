const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const bidController = require('../controllers/bid.controller');
const bidResultController = require('../controllers/bidresult.controller');

router.use(auth, role('ADMIN'));

router.post('/bids', bidController.createBid);
router.get('/bids', bidController.getBids);
router.get('/bids/:bidId', bidController.getBidById);
router.put('/bids/:bidId', bidController.updateBid);
router.delete('/bids/:bidId', bidController.deleteBid);
router.get('/bids/:bidId/all-bids', bidController.getAllBidsForBid);
router.get('/bids/:bidId/highest-bid', bidController.getHighestBid);

// Bid result routes
router.post('/bids/:bidId/declare-result', bidResultController.declareBidResult);
router.get('/bids/:bidId/result', bidResultController.getBidResult);

module.exports = router;
