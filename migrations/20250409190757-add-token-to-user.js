'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'active', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
    await queryInterface.addColumn('users', 'token', {
      type: Sequelize.DataTypes.STRING,
      allowNull: true
    });
    await queryInterface.addColumn('users', 'token_expires_at', {
      type: Sequelize.DATE,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'active');
    await queryInterface.removeColumn('users', 'token');
    await queryInterface.removeColumn('users', 'token_expires_at');
  }
};