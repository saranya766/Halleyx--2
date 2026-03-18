const Order = require('../models/order.model');
const { createNotification } = require('./notification.controller');

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const orderData = { ...req.body, userId: req.user ? req.user._id : null };
    const order = new Order(orderData);
    await order.save();
    if (req.user) {
      await createNotification('New Order Created', req.user.name + ' created a new order for ' + order.product, 'order_created', req.user._id);
    }
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    if (req.body.quantity && req.body.unitPrice) {
      req.body.totalAmount = req.body.quantity * req.body.unitPrice;
    }
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (req.user) {
      await createNotification('Order Updated', 'Order for ' + order.product + ' updated to ' + order.status, 'order_updated', req.user._id);
    }
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (req.user) {
      await createNotification('Order Deleted', 'Order for ' + order.product + ' has been deleted', 'order_deleted', req.user._id);
    }
    res.json({ success: true, message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
