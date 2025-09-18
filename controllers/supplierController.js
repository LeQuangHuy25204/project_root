const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
};

exports.create = async (req, res) => {
  if (req.method === 'GET') return res.render('suppliers/form', { supplier: null, error: null });
  const { name, address, phone } = req.body;
  try {
    await Supplier.create({ name, address, phone });
    res.redirect('/suppliers');
  } catch (err) {
  res.render('suppliers/form', { supplier: null, error: err.message });
  }
};

exports.edit = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (req.method === 'GET') return res.render('suppliers/form', { supplier });
  const { name, address, phone } = req.body;
  supplier.set({ name, address, phone });
  await supplier.save();
  res.redirect('/suppliers');
};

exports.delete = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};