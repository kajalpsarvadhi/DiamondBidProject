'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('bids', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        primaryKey: true
      },

      diamond_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'diamonds',
          key: 'id'
        },
        onDelete: 'RESTRICT'
      },

      base_bid_price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },

      start_time: {
        type: Sequelize.DATE,
        allowNull: false
      },

      end_time: {
        type: Sequelize.DATE,
        allowNull: false
      },

      status: {
        type: 'bid_status_enum',
        allowNull: false,
        defaultValue: 'DRAFT'
      },

      created_by: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('bids');
  }
};
