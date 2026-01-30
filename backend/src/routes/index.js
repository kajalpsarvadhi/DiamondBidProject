const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth.routes'));
router.use('/admin', require('./user.routes'));
router.use('/admin', require('./diamond.routes'));
router.use('/admin', require('./bid.routes'));
router.use('/user', require('./userBid.routes'));

module.exports = router;
