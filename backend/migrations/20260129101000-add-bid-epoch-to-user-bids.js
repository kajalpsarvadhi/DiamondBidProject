'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('user_bids', 'bid_epoch', {
      type: Sequelize.BIGINT,
      allowNull: false,
      defaultValue: Sequelize.literal('EXTRACT(EPOCH FROM NOW()) * 1000')
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('user_bids', 'bid_epoch');
  }
};

