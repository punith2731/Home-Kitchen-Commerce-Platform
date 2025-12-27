const express = require('express');
const router = express.Router();
const {
  getMyRestaurant,
  updateRestaurant,
  getMenu,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  toggleAvailability,
  getOrders,
  updateOrderStatus,
  getAnalytics,
} = require('../controllers/restaurantOwnerController');
const { verifyToken } = require('../middleware/authMiddleware');

// Middleware for restaurant owner verification
const isRestaurantOwner = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'restaurant_owner')) {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied. Restaurant owners only.' });
  }
};

// All routes are protected and require restaurant owner role
router.get('/my-restaurant', verifyToken, isRestaurantOwner, getMyRestaurant);
router.put('/restaurant', verifyToken, isRestaurantOwner, updateRestaurant);

// Menu management
router.get('/menu', verifyToken, isRestaurantOwner, getMenu);
router.post('/menu', verifyToken, isRestaurantOwner, addMenuItem);
router.put('/menu/:id', verifyToken, isRestaurantOwner, updateMenuItem);
router.delete('/menu/:id', verifyToken, isRestaurantOwner, deleteMenuItem);
router.patch('/menu/:id/availability', verifyToken, isRestaurantOwner, toggleAvailability);

// Order management
router.get('/orders', verifyToken, isRestaurantOwner, getOrders);
router.put('/orders/:id/status', verifyToken, isRestaurantOwner, updateOrderStatus);

// Analytics
router.get('/analytics', verifyToken, isRestaurantOwner, getAnalytics);

module.exports = router;
