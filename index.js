require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const models = require('./models'); // Import models to establish associations
const routes = require('./routes');
const { DataTypes } = require('sequelize')
const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));





// API Routes
const authMiddleware = require('./middlewares/authMiddleware');

app.use('/api', (req, res, next) => {
  // Bypass auth middleware for login and register routes
  if (req.path.match(/^\/(login|register)$/)) {
    return next();
  }
  return authMiddleware(req, res, next);
}, routes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Something went wrong!'
  });
});

const PORT = process.env.PORT || 5001;

// Start server after database is ready
sequelize.sync({ force: false })
  .then(() => {
    console.log('✅ Database tables synced');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Failed to sync database:', err.message);
    process.exit(1);
  });
