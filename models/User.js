const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('users', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  password: DataTypes.TEXT,
  role: {
    type: DataTypes.ENUM('USER', 'ADMIN', 'VENDOR')
  },
  created_at: DataTypes.DATE
}, {
  timestamps: false
});

module.exports = User;
