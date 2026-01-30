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
    await queryInterface.createTable('diamonds', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        primaryKey: true
      },

      diamond_code: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
      },

      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },

      carat_weight: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false
      },

      color: {
        type: 'diamond_color_enum',
        allowNull: false
      },

      clarity: {
        type: 'diamond_clarity_enum',
        allowNull: false
      },

      cut: {
        type: 'diamond_cut_enum',
        allowNull: false
      },

      base_price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },

      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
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
    await queryInterface.dropTable('diamonds');
  }
};
