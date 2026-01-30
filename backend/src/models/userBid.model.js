'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserBid = sequelize.define('UserBid', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },

    bid_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },

    bid_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    bid_epoch: {
      type: DataTypes.BIGINT,
      allowNull: false
    }
  }, {
    tableName: 'user_bids',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  UserBid.associate = (models) => {
    UserBid.belongsTo(models.Bid, { foreignKey: 'bid_id' });
    UserBid.belongsTo(models.User, { foreignKey: 'user_id' });
  };

  return UserBid;
};
