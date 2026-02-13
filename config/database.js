require('dotenv').config();
const { Sequelize } = require('sequelize');

// Database Connection
const sequelize = new Sequelize(
  process.env.DB_NAME || ' ',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
  }
);

// Test Database Connection and Sync Models
sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connected successfully');
    // Sync all models with the database
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ Database tables synced successfully');
  })
  .catch(err => console.error('❌ Database error:', err.message));

module.exports = sequelize;
