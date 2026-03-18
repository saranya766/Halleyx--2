const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');

const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
} = require('../controllers/order.controller');

router.get('/',       protect, getAllOrders);
router.get('/:id',    protect, getOrderById);
router.post('/',      protect, createOrder);
router.put('/:id',    protect, updateOrder);
router.delete('/:id', protect, deleteOrder);

module.exports = router;