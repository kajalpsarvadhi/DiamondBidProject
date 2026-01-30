const authService = require('../services/auth.service');

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    const result = await authService.login({ email, password });

    res.status(200).json(result);
  } catch (err) {
    res.status(401).json({
      message: err.message
    });
  }
};
