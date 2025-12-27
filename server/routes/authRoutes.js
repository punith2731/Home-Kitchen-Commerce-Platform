const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken, isAuthenticated } = require('../middleware/authMiddleware');

/**
 * Authentication Routes
 */

// User signup
router.post('/signup', authController.signup);

// User login
router.post('/login', authController.login);

// Admin login
router.post('/admin/login', authController.adminLogin);

// Get current user (protected route)
router.get('/me', verifyToken, authController.getCurrentUser);

// Update user profile
router.put('/profile', verifyToken, authController.updateProfile);

module.exports = router;
