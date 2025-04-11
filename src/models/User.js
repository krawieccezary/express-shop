const { Sequelize, DataTypes } = require('sequelize');

const sequelize = require('../utils/database');
const UserRoles = require('../enums/userRoles');

const User = sequelize.define('user', {
  id: {
    type: DataTypes.UUID,
    defaultValue: Sequelize.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  surname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING, 
    allowNull: false
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  roles: {
    type: DataTypes.JSON,
    allowNull: false
  },
  active: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  token: {
    type: DataTypes.STRING,
    allowNull: true
  },
  token_expires_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
});

User.prototype.isAdmin = function() {
  return Array.isArray(this.roles) && this.roles.includes(UserRoles.ADMIN);
};

module.exports = User;