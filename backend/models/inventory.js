const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Inventory = sequelize.define('Inventory', {
  name: { type: DataTypes.STRING, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  expiryDate: { type: DataTypes.DATE, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
});

module.exports = Inventory;