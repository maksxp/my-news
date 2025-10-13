'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('users', 'is_banned', 'isBanned');
    await queryInterface.renameColumn('users', 'ban_reason', 'banReason');
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('users', 'isBanned', 'is_banned');
    await queryInterface.renameColumn('users', 'banReason', 'ban_reason');
  }
};
