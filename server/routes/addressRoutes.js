const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const { verifyToken } = require('../middleware/authMiddleware');

/**
 * Address Routes
 */

// Get all user addresses
router.get('/', verifyToken, addressController.getUserAddresses);

// Add new address
router.post('/', verifyToken, addressController.addAddress);

// Update address
router.put('/:id', verifyToken, addressController.updateAddress);

// Delete address
router.delete('/:id', verifyToken, addressController.deleteAddress);

// Set default address
router.put('/:id/default', verifyToken, addressController.setDefaultAddress);

module.exports = router;
