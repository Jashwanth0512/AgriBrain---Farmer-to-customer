const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isActive) {
        return res.status(400).json({ success: false, message: "One or more products are unavailable" });
      }
      if (product.quantity < item.quantity) {
        return res.status(400).json({ success: false, message: `${product.name} does not have enough stock` });
      }
      totalAmount += product.price * item.quantity;
      orderItems.push({ productId: product._id, quantity: item.quantity, price: product.price });
    }

    const order = await Order.create({
      buyerId: req.user.id,
      items: orderItems,
      totalAmount,
      shippingAddress,
      paymentMethod,
    });

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { quantity: -item.quantity } });
    }

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyerId: req.user.id }).populate("items.productId", "name price").sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getFarmerOrders = async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.user.id }).select("_id");
    const productIds = products.map((product) => product._id);
    const orders = await Order.find({ "items.productId": { $in: productIds } }).populate("items.productId", "name price").sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const allowedStatuses = ["Pending", "Accepted", "Rejected", "Delivered"];
    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    const products = await Product.find({ farmerId: req.user.id }).select("_id");
    const productIds = products.map((product) => String(product._id));
    const ownsOrderItem = order.items.some((item) => productIds.includes(String(item.productId)));
    if (!ownsOrderItem && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    order.status = req.body.status;
    await order.save();
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
