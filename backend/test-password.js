const { hashPassword, comparePassword } = require('./src/utils/password');

(async () => {
  const hash = await hashPassword('admin123');
  console.log('Hash:', hash);
  console.log('Match:', await comparePassword('admin123', hash)); // true
})();
