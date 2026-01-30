const { verifyToken } = require('../utils/jwt');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    // console.log('AUTH HEADER RAW:', req.headers.authorization);

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const token = authHeader.split(' ')[1];
    // console.log('TOKEN RECEIVED:', token);
    const decoded = verifyToken(token);

    req.user = decoded; // { id, role, iat, exp }
    next();
  } catch (err) {
    // console.error('AUTH ERROR:', err.message);

    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};
