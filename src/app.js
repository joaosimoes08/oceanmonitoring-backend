const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const apiRoutes = require('./routes/api');

const authMiddleware = require('./middleware/auth');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://10.0.0.249:3002'
}));
app.use(morgan('dev'));
app.use(express.json());

const path = require('path');

const rateLimiter = require('./middleware/rateLimiter');

// Routes
app.use('/ota', express.static(path.join(__dirname, 'data/firmware')));
app.use('/api', rateLimiter, authMiddleware, apiRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    message: 'Resource not found',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

module.exports = app;
