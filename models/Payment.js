const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('payments', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  booking_id: DataTypes.INTEGER,
  payment_gateway: DataTypes.STRING,
  payment_id: DataTypes.STRING,
  amount: DataTypes.DECIMAL,
  status: DataTypes.STRING,
  created_at: DataTypes.DATE
});

module.exports = Payment;
