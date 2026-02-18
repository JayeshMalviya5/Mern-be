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

// Just export sequelize, syncing happens in index.js

module.exports = sequelize;
