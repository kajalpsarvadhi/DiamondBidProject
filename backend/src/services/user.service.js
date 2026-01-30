const { User } = require('../models');
const { hashPassword } = require('../utils/password');

exports.createUser = async ({ name, email, password, role }) => {
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
        throw new Error('Email already exists');
    }

    const passwordHash = await hashPassword(password);

    const user = await User.create({
        name,
        email,
        password_hash: passwordHash,
        role,
        is_active: true
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_active: user.is_active
    };
};

exports.getAllUsers = async () => {
    return User.findAll({
        attributes: ['id', 'name', 'email', 'role', 'is_active', 'created_at']
    });
};

exports.updateUserStatus = async (userId, isActive) => {
    const user = await User.findByPk(userId);

    if (!user) {
        throw new Error('User not found');
    }

    user.is_active = isActive;
    await user.save();

    return {
        id: user.id,
        is_active: user.is_active
    };
};
