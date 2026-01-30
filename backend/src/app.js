const cors = require('cors');

const express = require('express');

const auth = require('./middlewares/auth.middleware');
const routes = require('./routes');
const app = express();
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true
  })
);
app.use((req, res, next) => {
  console.log('INCOMING REQUEST:', req.method, req.url);
  next();
});
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});


app.get('/secure-test', auth, (req, res) => {
  res.json({
    message: 'Access granted',
    user: req.user
  });
});

app.use('/api', routes);


module.exports = app;
