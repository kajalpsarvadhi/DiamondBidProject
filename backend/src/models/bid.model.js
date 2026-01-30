'use strict';

module.exports = (sequelize, DataTypes) => {
  const Bid = sequelize.define('Bid', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    base_bid_price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },

    start_time: {
      type: DataTypes.DATE,
      allowNull: false
    },

    end_time: {
      type: DataTypes.DATE,
      allowNull: false
    },

    status: {
      type: DataTypes.ENUM('DRAFT', 'ACTIVE', 'CLOSED'),
      allowNull: false,
      defaultValue: 'DRAFT'
    },
    start_epoch: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    end_epoch: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
  }, {
    tableName: 'bids',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Bid.associate = (models) => {
    Bid.belongsTo(models.Diamond, { foreignKey: 'diamond_id' });
    Bid.belongsTo(models.User, { foreignKey: 'created_by' });
    Bid.hasMany(models.UserBid, { foreignKey: 'bid_id' });
    Bid.hasOne(models.BidResult, { foreignKey: 'bid_id' });
  };

  return Bid;
};
