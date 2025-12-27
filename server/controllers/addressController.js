/**
 * Address Controller
 * Handles user address operations
 */

const Address = require('../models/Address');

/**
 * Get all user addresses
 */
exports.getUserAddresses = async (req, res) => {
  try {
    const userId = req.user.userId;

    const addresses = await Address.find({ user: userId });

    res.status(200).json({ addresses });
  } catch (error) {
    console.error('Error fetching addresses:', error);
    res.status(500).json({ error: 'Error fetching addresses' });
  }
};

/**
 * Add new address
 */
exports.addAddress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const {
      label,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      latitude,
      longitude,
      instructions,
    } = req.body;

    if (!addressLine1 || !city || !state || !pincode || !latitude || !longitude) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const address = new Address({
      user: userId,
      label,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      latitude,
      longitude,
      instructions,
    });

    await address.save();

    res.status(201).json({
      message: 'Address added successfully',
      address,
    });
  } catch (error) {
    console.error('Error adding address:', error);
    res.status(500).json({ error: 'Error adding address' });
  }
};

/**
 * Update address
 */
exports.updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const userId = req.user.userId;

    const address = await Address.findOneAndUpdate(
      { _id: id, user: userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    res.status(200).json({
      message: 'Address updated successfully',
      address,
    });
  } catch (error) {
    console.error('Error updating address:', error);
    res.status(500).json({ error: 'Error updating address' });
  }
};

/**
 * Delete address
 */
exports.deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const address = await Address.findOneAndDelete({ _id: id, user: userId });

    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    res.status(200).json({ message: 'Address deleted successfully' });
  } catch (error) {
    console.error('Error deleting address:', error);
    res.status(500).json({ error: 'Error deleting address' });
  }
};

/**
 * Set default address
 */
exports.setDefaultAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Remove default from all addresses
    await Address.updateMany({ user: userId }, { isDefault: false });

    // Set new default
    const address = await Address.findOneAndUpdate(
      { _id: id, user: userId },
      { isDefault: true },
      { new: true }
    );

    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    res.status(200).json({
      message: 'Default address updated',
      address,
    });
  } catch (error) {
    console.error('Error setting default address:', error);
    res.status(500).json({ error: 'Error setting default address' });
  }
};
