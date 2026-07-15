const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Cart = require('../models/Cart');

const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, taxPrice, shippingPrice, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) {
    res.status(400); throw new Error('No order items');
  }
  const order = new Order({ user: req.user._id, orderItems, shippingAddress, paymentMethod, taxPrice, shippingPrice, totalPrice });
  const createdOrder = await order.save();
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.status(201).json(createdOrder);
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (order && (order.user._id.toString() === req.user._id.toString() || req.user.isAdmin)) {
    res.json(order);
  } else {
    res.status(404); throw new Error('Order not found');
  }
});

const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.status = 'processing';
    order.paymentResult = { id: req.body.id, status: req.body.status, update_time: req.body.update_time, email_address: req.body.payer?.email_address };
    const updated = await order.save();
    res.json(updated);
  } else {
    res.status(404); throw new Error('Order not found');
  }
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (order) {
    order.status = req.body.status;
    if (req.body.status === 'delivered') { order.isDelivered = true; order.deliveredAt = Date.now(); }
    if (req.body.trackingNumber) order.trackingNumber = req.body.trackingNumber;
    const updated = await order.save();
    res.json(updated);
  } else {
    res.status(404); throw new Error('Order not found');
  }
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name email').sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = { createOrder, getOrderById, updateOrderToPaid, updateOrderStatus, getMyOrders, getOrders };
