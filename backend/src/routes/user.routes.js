const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const userController = require('../controllers/user.controller');

router.use(auth, role('ADMIN'));

router.post('/users', userController.createUser);
router.get('/users', userController.getUsers);
router.patch('/users/:id/status', userController.updateUserStatus);

module.exports = router;
