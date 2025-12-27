const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  updateProfile,
  updateStatus,
  updateLocation,
  getAvailableOrders,
  acceptOrder,
  updateDeliveryStatus,
  getMyOrders,
  getEarnings,
  getAllPartners,
  verifyPartner,
} = require('../controllers/deliveryPartnerController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

// Create middleware for delivery partner verification
const isDeliveryPartner = (req, res, next) => {
  if (req.user && req.user.role === 'delivery') {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied. Delivery partners only.' });
  }
};

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes - Delivery Partner
router.get('/me', verifyToken, isDeliveryPartner, getProfile);
router.put('/profile', verifyToken, isDeliveryPartner, updateProfile);
router.put('/status', verifyToken, isDeliveryPartner, updateStatus);
router.put('/location', verifyToken, isDeliveryPartner, updateLocation);
router.get('/orders/available', verifyToken, isDeliveryPartner, getAvailableOrders);
router.post('/orders/:orderId/accept', verifyToken, isDeliveryPartner, acceptOrder);
router.put('/orders/:orderId/status', verifyToken, isDeliveryPartner, updateDeliveryStatus);
router.get('/orders/my', verifyToken, isDeliveryPartner, getMyOrders);
router.get('/earnings', verifyToken, isDeliveryPartner, getEarnings);

// Admin routes
router.get('/all', verifyToken, isAdmin, getAllPartners);
router.put('/:id/verify', verifyToken, isAdmin, verifyPartner);

module.exports = router;
