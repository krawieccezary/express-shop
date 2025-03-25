const { Sequelize, DataTypes } = require('sequelize');

const sequelize = require('../utils/database');
const User = require('./User');

const Cart = sequelize.define('cart', {
  id: {
    type: DataTypes.UUID,
    defaultValue: Sequelize.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  }
}, {
  indexes: [
    {
      unique: true,
      fields: ['userId']
    }
  ]
});

module.exports = Cart;