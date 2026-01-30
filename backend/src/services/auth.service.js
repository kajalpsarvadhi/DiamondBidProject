const { User } = require('../models');
const { comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');

exports.login = async ({ email, password }) => {
  // 1. Find user
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // 2. Check active
  if (!user.is_active) {
    throw new Error('User account is deactivated');
  }

  // 3. Compare password
  const isMatch = await comparePassword(password, user.password_hash);

  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  // 4. Generate token
  const token = generateToken({
    id: user.id,
    role: user.role
  });

  // 5. Return safe response
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};
