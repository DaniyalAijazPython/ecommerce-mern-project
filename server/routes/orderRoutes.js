const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { orderItems, shippingAddress, totalPrice, userId } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const order = new Order({
      user: userId,
      orderItems,
      shippingAddress,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder); 
    
  } catch (error) {
    console.error("Order Creation Error:", error);
    res.status(500).json({ message: 'Server error while creating order', error: error.message });
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders/:id
router.get('/myorders/:id', async (req, res) => {
  const orders = await Order.find({ user: req.params.id });
  res.json(orders);
});

module.exports = router;