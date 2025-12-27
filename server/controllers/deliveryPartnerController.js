const DeliveryPartner = require('../models/DeliveryPartner');
const Order = require('../models/Order');
const jwt = require('jsonwebtoken');
const { sendSuccess, sendError } = require('../utils/responseHelper');

/**
 * Delivery Partner Authentication and Management Controller
 */

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id, role: 'delivery' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// @desc    Register delivery partner
// @route   POST /api/delivery/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      vehicleType,
      vehicleNumber,
      drivingLicense,
      aadharNumber,
    } = req.body;

    // Check if delivery partner already exists
    const existingPartner = await DeliveryPartner.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingPartner) {
      return sendError(res, 'Delivery partner already exists with this email or phone', 400);
    }

    // Create delivery partner
    const partner = await DeliveryPartner.create({
      firstName,
      lastName,
      email,
      phone,
      password,
      vehicleType,
      vehicleNumber,
      drivingLicense,
      aadharNumber,
    });

    const token = generateToken(partner._id);

    sendSuccess(res, 'Registration successful. Awaiting verification.', { partner, token }, 201);
  } catch (error) {
    console.error('Register error:', error);
    sendError(res, error.message, 500);
  }
};

// @desc    Login delivery partner
// @route   POST /api/delivery/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find delivery partner with password
    const partner = await DeliveryPartner.findOne({ email }).select('+password');

    if (!partner) {
      return sendError(res, 'Invalid credentials', 401);
    }

    // Check if active
    if (!partner.isActive) {
      return sendError(res, 'Your account has been deactivated', 403);
    }

    // Verify password
    const isPasswordCorrect = await partner.comparePassword(password);
    if (!isPasswordCorrect) {
      return sendError(res, 'Invalid credentials', 401);
    }

    const token = generateToken(partner._id);

    // Update status to available
    partner.status = 'available';
    await partner.save();

    sendSuccess(res, 'Login successful', {
      partner: partner.toJSON(),
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    sendError(res, error.message, 500);
  }
};

// @desc    Get delivery partner profile
// @route   GET /api/delivery/me
// @access  Private (Delivery Partner)
exports.getProfile = async (req, res) => {
  try {
    const partner = await DeliveryPartner.findById(req.user.id);
    sendSuccess(res, 'Profile fetched', { partner });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update delivery partner profile
// @route   PUT /api/delivery/profile
// @access  Private (Delivery Partner)
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, profilePicture, bankDetails, workingHours } = req.body;

    const partner = await DeliveryPartner.findById(req.user.id);

    if (firstName) partner.firstName = firstName;
    if (lastName) partner.lastName = lastName;
    if (phone) partner.phone = phone;
    if (profilePicture) partner.profilePicture = profilePicture;
    if (bankDetails) partner.bankDetails = bankDetails;
    if (workingHours) partner.workingHours = workingHours;

    await partner.save();

    sendSuccess(res, 'Profile updated successfully', { partner });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update delivery partner status
// @route   PUT /api/delivery/status
// @access  Private (Delivery Partner)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['offline', 'available', 'busy'].includes(status)) {
      return sendError(res, 'Invalid status', 400);
    }

    const partner = await DeliveryPartner.findById(req.user.id);
    partner.status = status;
    await partner.save();

    sendSuccess(res, 'Status updated', { status });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update current location
// @route   PUT /api/delivery/location
// @access  Private (Delivery Partner)
exports.updateLocation = async (req, res) => {
  try {
    const { latitude, longitude, address } = req.body;

    const partner = await DeliveryPartner.findById(req.user.id);
    partner.currentLocation = { latitude, longitude, address };
    await partner.save();

    sendSuccess(res, 'Location updated', { location: partner.currentLocation });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get available orders for delivery
// @route   GET /api/delivery/orders/available
// @access  Private (Delivery Partner)
exports.getAvailableOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      status: 'confirmed',
      deliveryPartner: null,
    })
      .populate('user', 'firstName lastName phone')
      .populate('restaurant', 'name address phone')
      .populate('deliveryAddress')
      .sort('-createdAt')
      .limit(20);

    sendSuccess(res, 'Available orders fetched', { orders });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Accept delivery order
// @route   POST /api/delivery/orders/:orderId/accept
// @access  Private (Delivery Partner)
exports.acceptOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return sendError(res, 'Order not found', 404);
    }

    if (order.deliveryPartner) {
      return sendError(res, 'Order already assigned to another delivery partner', 400);
    }

    if (order.status !== 'confirmed') {
      return sendError(res, 'Order is not available for pickup', 400);
    }

    // Assign delivery partner
    order.deliveryPartner = req.user.id;
    order.status = 'preparing';
    order.statusHistory.push({
      status: 'preparing',
      timestamp: Date.now(),
    });
    await order.save();

    // Update delivery partner status
    const partner = await DeliveryPartner.findById(req.user.id);
    partner.status = 'busy';
    await partner.save();

    sendSuccess(res, 'Order accepted successfully', { order });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update delivery status
// @route   PUT /api/delivery/orders/:orderId/status
// @access  Private (Delivery Partner)
exports.updateDeliveryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return sendError(res, 'Order not found', 404);
    }

    if (order.deliveryPartner.toString() !== req.user.id) {
      return sendError(res, 'You are not assigned to this order', 403);
    }

    const validStatuses = ['preparing', 'out_for_delivery', 'delivered'];
    if (!validStatuses.includes(status)) {
      return sendError(res, 'Invalid status', 400);
    }

    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: Date.now(),
    });

    if (status === 'delivered') {
      order.deliveredAt = Date.now();
      
      // Update delivery partner earnings and stats
      const partner = await DeliveryPartner.findById(req.user.id);
      partner.totalDeliveries += 1;
      partner.earnings.total += order.deliveryCharge || 40;
      partner.earnings.pending += order.deliveryCharge || 40;
      partner.status = 'available';
      await partner.save();
    }

    await order.save();

    sendSuccess(res, 'Order status updated', { order });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get my delivery orders
// @route   GET /api/delivery/orders/my
// @access  Private (Delivery Partner)
exports.getMyOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { deliveryPartner: req.user.id };
    
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('user', 'firstName lastName phone')
      .populate('restaurant', 'name address phone')
      .populate('deliveryAddress')
      .sort('-createdAt');

    sendSuccess(res, 'Orders fetched', { orders, count: orders.length });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get earnings summary
// @route   GET /api/delivery/earnings
// @access  Private (Delivery Partner)
exports.getEarnings = async (req, res) => {
  try {
    const partner = await DeliveryPartner.findById(req.user.id);
    
    const completedOrders = await Order.find({
      deliveryPartner: req.user.id,
      status: 'delivered',
    }).select('deliveryCharge createdAt');

    sendSuccess(res, 'Earnings fetched', {
      earnings: partner.earnings,
      totalDeliveries: partner.totalDeliveries,
      completedOrders,
    });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get all delivery partners (Admin)
// @route   GET /api/delivery/all
// @access  Private (Admin)
exports.getAllPartners = async (req, res) => {
  try {
    const partners = await DeliveryPartner.find().sort('-createdAt');
    sendSuccess(res, 'Delivery partners fetched', { partners, count: partners.length });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Verify delivery partner (Admin)
// @route   PUT /api/delivery/:id/verify
// @access  Private (Admin)
exports.verifyPartner = async (req, res) => {
  try {
    const partner = await DeliveryPartner.findById(req.params.id);
    
    if (!partner) {
      return sendError(res, 'Delivery partner not found', 404);
    }

    partner.isVerified = true;
    await partner.save();

    sendSuccess(res, 'Delivery partner verified', { partner });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};
