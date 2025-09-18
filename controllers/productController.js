const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.list = async (req, res) => {
  const { supplier, search } = req.query;
  let filter = {};
  if (supplier) filter.supplier = supplier;
  if (search) filter.name = { $regex: search, $options: 'i' };
  const products = await Product.find(filter).populate('supplier');
  const suppliers = await Supplier.find();
  res.render('products/index', { products, suppliers, selectedSupplier: supplier, search });
};

exports.create = async (req, res) => {
  const suppliers = await Supplier.find();
  if (req.method === 'GET') return res.render('products/form', { suppliers, product: null });
  const { name, price, quantity, supplier } = req.body;
  try {
    await Product.create({ name, price, quantity, supplier });
    res.redirect('/products');
  } catch (err) {
    res.render('products/form', { suppliers, product: null, error: err.message });
  }
};

exports.edit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  if (req.method === 'GET') return res.render('products/form', { product, suppliers });
  const { name, price, quantity, supplier } = req.body;
  product.set({ name, price, quantity, supplier });
  await product.save();
  res.redirect('/products');
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};