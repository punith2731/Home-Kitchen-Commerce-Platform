const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * Cart Routes
 */

// Get user's cart
router.get('/', verifyToken, cartController.getCart);

// Add item to cart
router.post('/add', verifyToken, cartController.addToCart);

// Update cart item quantity
router.put('/update', verifyToken, cartController.updateCartItem);

// Remove item from cart
router.delete('/remove', verifyToken, cartController.removeFromCart);

// Clear cart
router.delete('/', verifyToken, cartController.clearCart);

// Apply coupon
router.post('/coupon', verifyToken, cartController.applyCoupon);

module.exports = router;
