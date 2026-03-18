const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/',       protect, orderController.getAllOrders);
router.get('/:id',    protect, orderController.getOrderById);
router.post('/',      protect, orderController.createOrder);
router.put('/:id',    protect, orderController.updateOrder);
router.delete('/:id', protect, orderController.deleteOrder);

module.exports = router;