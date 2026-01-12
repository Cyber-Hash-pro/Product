const Product = require('../models/Product');

exports.addProduct = async (req, res, next) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'productId must be unique' });
    if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
    next(err);
  }
};

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid product id' });
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid product id' });
    next(err);
  }
};

exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.getProductsByPrice = async (req, res, next) => {
  try {
    const value = parseFloat(req.params.value);
    if (isNaN(value)) return res.status(400).json({ message: 'Invalid price value' });
    const products = await Product.find({ price: { $lt: value } });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.getProductsByRating = async (req, res, next) => {
  try {
    const value = parseFloat(req.params.value);
    if (isNaN(value)) return res.status(400).json({ message: 'Invalid rating value' });
    const products = await Product.find({ rating: { $gt: value } });
    res.json(products);
  } catch (err) {
    next(err);
  }
};
