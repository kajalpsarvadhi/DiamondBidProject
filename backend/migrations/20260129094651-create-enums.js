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

    await queryInterface.sequelize.query(`
      CREATE TYPE user_role_enum AS ENUM ('ADMIN', 'USER');
      CREATE TYPE bid_status_enum AS ENUM ('DRAFT', 'ACTIVE', 'CLOSED');
      CREATE TYPE diamond_color_enum AS ENUM ('D', 'E', 'F', 'G', 'H', 'I', 'J','K','L','M','N','O','P','Q','R');
      CREATE TYPE diamond_clarity_enum AS ENUM ('IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2');
      CREATE TYPE diamond_cut_enum AS ENUM ('EXCELLENT', 'VERY_GOOD', 'GOOD', 'FAIR');
    `);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS diamond_cut_enum;
      DROP TYPE IF EXISTS diamond_clarity_enum;
      DROP TYPE IF EXISTS diamond_color_enum;
      DROP TYPE IF EXISTS bid_status_enum;
      DROP TYPE IF EXISTS user_role_enum;
    `);
  }
};
