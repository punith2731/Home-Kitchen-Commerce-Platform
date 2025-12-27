const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurantController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

/**
 * Restaurant Routes
 */

// Get all restaurants
router.get('/', restaurantController.getAllRestaurants);

// Get nearby restaurants
router.get('/nearby', restaurantController.getNearbyRestaurants);

// Get restaurant by ID
router.get('/:id', restaurantController.getRestaurantById);

// Create restaurant (admin only)
router.post('/', verifyToken, isAdmin, restaurantController.createRestaurant);

// Update restaurant (admin only)
router.put('/:id', verifyToken, isAdmin, restaurantController.updateRestaurant);

// Delete restaurant (admin only)
router.delete('/:id', verifyToken, isAdmin, restaurantController.deleteRestaurant);

module.exports = router;
