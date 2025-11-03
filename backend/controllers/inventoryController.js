const Inventory = require('../models/inventory');

exports.getAllItems = async (req, res) => {
  const items = await Inventory.findAll();
  res.json(items);
};

exports.createItem = async (req, res) => {
  const item = await Inventory.create(req.body);
  res.status(201).json(item);
};

exports.updateItem = async (req, res) => {
  await Inventory.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Updated' });
};

exports.deleteItem = async (req, res) => {
  await Inventory.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
};