const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Booking = sequelize.define('bookings', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: DataTypes.INTEGER,
  vehicle_id: DataTypes.INTEGER,
  start_time: DataTypes.DATE,
  end_time: DataTypes.DATE,
  total_price: DataTypes.DECIMAL,
  status: {
    type: DataTypes.ENUM('CONFIRMED', 'CANCELLED', 'COMPLETED')
  },
  created_at: DataTypes.DATE
});

module.exports = Booking;
