const { Diamond } = require('../models');

exports.createDiamond = async (data) => {
  return Diamond.create({
    diamond_code: data.diamond_code,
    name: data.name,
    carat_weight: data.carat_weight,
    color: data.color,
    clarity: data.clarity,
    cut: data.cut,
    base_price: data.base_price,
    is_active: true
  });
};

exports.getAllDiamonds = async () => {
  return Diamond.findAll({
    order: [['created_at', 'DESC']]
  });
};

exports.updateDiamondStatus = async (diamondId, isActive) => {
  const diamond = await Diamond.findByPk(diamondId);

  if (!diamond) {
    throw new Error('Diamond not found');
  }

  diamond.is_active = isActive;
  await diamond.save();

  return diamond;
};
