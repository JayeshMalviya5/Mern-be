const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vehicle = sequelize.define('vehicles', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  type: {
    type: DataTypes.ENUM('BIKE', 'SCOOTY', 'E_RICKSHAW')
  },
  brand: DataTypes.STRING,
  model: DataTypes.STRING,
  price_per_hr: DataTypes.DECIMAL,
  status: {
    type: DataTypes.ENUM('AVAILABLE', 'BOOKED', 'MAINTENANCE')
  },
  latitude: DataTypes.DOUBLE,
  longitude: DataTypes.DOUBLE,
  created_at: DataTypes.DATE
});

module.exports = Vehicle;
