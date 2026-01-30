module.exports = (sequelize, DataTypes) => {
  const BidResult = sequelize.define('BidResult', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    bid_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    winner_user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    winning_bid_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    winning_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    declared_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'bid_results',
    timestamps: false,
    indexes: [
      {
        unique: true,
        fields: ['bid_id']
      }
    ]
  });

  BidResult.associate = (models) => {
    BidResult.belongsTo(models.Bid, { foreignKey: 'bid_id' });
    BidResult.belongsTo(models.User, { foreignKey: 'winner_user_id' });
    BidResult.belongsTo(models.UserBid, { foreignKey: 'winning_bid_id' });
  };



  return BidResult;
};
