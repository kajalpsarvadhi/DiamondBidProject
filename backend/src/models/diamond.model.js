'use strict';

module.exports = (sequelize, DataTypes) => {
  const Diamond = sequelize.define('Diamond', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    diamond_code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },

    carat_weight: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false
    },

    color: {
      type: DataTypes.ENUM('D', 'E', 'F', 'G', 'H', 'I', 'J'),
      allowNull: false
    },

    clarity: {
      type: DataTypes.ENUM('IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'),
      allowNull: false
    },

    cut: {
      type: DataTypes.ENUM('EXCELLENT', 'VERY_GOOD', 'GOOD', 'FAIR'),
      allowNull: false
    },

    base_price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },

    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'diamonds',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Diamond.associate = (models) => {
    Diamond.hasMany(models.Bid, { foreignKey: 'diamond_id' });
  };

  return Diamond;
};
