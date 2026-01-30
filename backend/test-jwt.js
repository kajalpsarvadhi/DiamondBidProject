require('dotenv').config();

const { generateToken, verifyToken } = require('./src/utils/jwt');

const token = generateToken({ id: '123', role: 'ADMIN' });
console.log('Token:', token);

const decoded = verifyToken(token);
console.log('Decoded:', decoded);
