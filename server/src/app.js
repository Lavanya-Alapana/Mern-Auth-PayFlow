const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/payment', require('./routes/payment'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to MERN Auth API' });
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;
