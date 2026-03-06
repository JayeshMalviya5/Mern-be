require('dotenv').config();
const { Sequelize } = require('sequelize');

const dialectOptions = process.env.DB_HOST === 'localhost' || process.env.DB_HOST === '127.0.0.1'
  ? {}
  : {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  };

// 🔐 STRICT RDS CONFIG — NO FALLBACKS
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres',
    logging: false,
    dialectOptions
  }
);
sequelize.authenticate()
  .then(() => console.log('✅ Database connected successfully'))
  .catch(err => console.error('❌ Database connection error:', err));

module.exports = sequelize;

