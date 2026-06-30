const Product = require("../models/Product");
const Farm = require("../models/Farm");

exports.createProduct = async (req, res) => {
  try {
    const farm = await Farm.findOne({ _id: req.body.farmId, farmerId: req.user.id });
    if (!farm) return res.status(404).json({ success: false, message: "Farm not found" });

    const images = (req.files || []).map((file) => `/uploads/${file.filename}`);
    const product = await Product.create({ ...req.body, images, farmerId: req.user.id });
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;
    const filter = { isActive: true };

    if (search) filter.name = { $regex: search, $options: "i" };
    if (category) filter.category = category;

    const products = await Product.find(filter).populate("farmId", "farmName location").sort({ createdAt: -1 });
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("farmId", "farmName location");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const existingProduct = await Product.findOne({ _id: req.params.id, farmerId: req.user.id });
    if (!existingProduct) return res.status(404).json({ success: false, message: "Product not found" });

    const images = (req.files || []).map((file) => `/uploads/${file.filename}`);
    const updates = {
      ...req.body,
      images: images.length ? [...existingProduct.images, ...images] : existingProduct.images,
    };

    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, farmerId: req.user.id },
      updates,
      { new: true }
    );
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, farmerId: req.user.id });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
