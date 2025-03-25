const { Sequelize, DataTypes } = require('sequelize');

const sequelize = require('../utils/database');
const Cart = require('./Cart');
const Product = require('./Product');

const CartItem = sequelize.define('cartItem', {
  id: {
    type: DataTypes.UUID,
    defaultValue: Sequelize.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  cartId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Cart,
      key: 'id'
    }
  },
  productId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Product,
      key: 'id'
    }
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: 1
    }
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
    indexes: [
      {
        unique: true,
        fields: ['cartId', 'productId']
      }
    ]
})

module.exports = CartItem;