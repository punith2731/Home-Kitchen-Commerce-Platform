const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

/**
 * Food Item Routes
 */

// Get all food items
router.get('/', foodController.getAllFoodItems);

// Get popular food items
router.get('/popular/list', foodController.getPopularFoodItems);

// Get food item by ID
router.get('/:id', foodController.getFoodItemById);

// Create food item (admin only)
router.post('/', verifyToken, isAdmin, foodController.createFoodItem);

// Update food item (admin only)
router.put('/:id', verifyToken, isAdmin, foodController.updateFoodItem);

// Delete food item (admin only)
router.delete('/:id', verifyToken, isAdmin, foodController.deleteFoodItem);

module.exports = router;
