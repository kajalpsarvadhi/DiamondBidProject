const userService = require('../services/user.service');

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await userService.createUser({
      name,
      email,
      password,
      role
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { is_active } = req.body;

    const result = await userService.updateUserStatus(
      req.params.id,
      is_active
    );

    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
