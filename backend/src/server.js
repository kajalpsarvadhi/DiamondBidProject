require('dotenv').config();

// console.log('SERVER JWT SECRET:', process.env.JWT_SECRET);
const app = require('./app');
const db = require('./models');
const bidService = require('./services/bid.service');

const PORT = process.env.PORT || 3000;

db.sequelize.authenticate()
  .then(() => {
    console.log('Database connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to DB:', err);
  });


console.log('NOW (epoch):', Date.now());


setInterval(() => {
  // console.log('Running bid status updater...');
  bidService.updateBidStatuses();
}, 60000);

