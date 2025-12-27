const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

/**
 * Order Routes
 */

// Create new order
router.post('/', verifyToken, orderController.createOrder);

// Get user's orders
router.get('/', verifyToken, orderController.getUserOrders);

// Get order by ID
router.get('/:orderId', verifyToken, orderController.getOrderById);

// Verify payment
router.post('/verify-payment', verifyToken, orderController.verifyPayment);

// Cancel order
router.put('/:orderId/cancel', verifyToken, orderController.cancelOrder);

// Update order status (admin only)
router.put('/:orderId/status', verifyToken, isAdmin, orderController.updateOrderStatus);

// Add review to order
router.post('/:orderId/review', verifyToken, orderController.addReview);

module.exports = router;
