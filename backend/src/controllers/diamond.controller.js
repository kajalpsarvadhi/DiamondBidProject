const diamondService = require('../services/diamond.service');

exports.createDiamond = async (req, res) => {
  try {
    const {
      diamond_code,
      name,
      carat_weight,
      color,
      clarity,
      cut,
      base_price
    } = req.body;

    if (
      !diamond_code ||
      !name ||
      !carat_weight ||
      !color ||
      !clarity ||
      !cut ||
      !base_price
    ) {
      return res.status(400).json({
        message: 'All diamond fields are required'
      });
    }

    const diamond = await diamondService.createDiamond(req.body);
    res.status(201).json(diamond);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getDiamonds = async (req, res) => {
  const diamonds = await diamondService.getAllDiamonds();
  res.json(diamonds);
};

exports.updateDiamondStatus = async (req, res) => {
  try {
    const { is_active } = req.body;

    if (typeof is_active !== 'boolean') {
      return res.status(400).json({
        message: 'is_active must be true or false'
      });
    }

    const diamond = await diamondService.updateDiamondStatus(
      req.params.id,
      is_active
    );

    res.json(diamond);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
