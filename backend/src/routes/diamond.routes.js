const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const diamondController = require('../controllers/diamond.controller');

// Protect all diamond routes
router.use(auth, role('ADMIN'));

router.post('/diamonds', diamondController.createDiamond);
router.get('/diamonds', diamondController.getDiamonds);
router.patch('/diamonds/:id/status', diamondController.updateDiamondStatus);

module.exports = router;
