const Restaurant = require('../models/Restaurant');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');
const { sendSuccess, sendError } = require('../utils/responseHelper');

/**
 * Restaurant Owner Dashboard Controller
 * For restaurant owners to manage their restaurant
 */

// @desc    Get restaurant owner's restaurant
// @route   GET /api/restaurant-owner/my-restaurant
// @access  Private (Restaurant Owner)
exports.getMyRestaurant = async (req, res) => {
  try {
    // Assuming restaurant owner user has restaurantId field or we link by admin user
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found for this account', 404);
    }

    sendSuccess(res, 'Restaurant fetched', { restaurant });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update restaurant details
// @route   PUT /api/restaurant-owner/restaurant
// @access  Private (Restaurant Owner)
exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const {
      description,
      phone,
      email,
      deliveryTime,
      deliveryCharge,
      minOrderValue,
      isOpen,
      openingHours,
      closingHours,
    } = req.body;

    if (description) restaurant.description = description;
    if (phone) restaurant.phone = phone;
    if (email) restaurant.email = email;
    if (deliveryTime) restaurant.deliveryTime = deliveryTime;
    if (deliveryCharge !== undefined) restaurant.deliveryCharge = deliveryCharge;
    if (minOrderValue !== undefined) restaurant.minOrderValue = minOrderValue;
    if (isOpen !== undefined) restaurant.isOpen = isOpen;
    if (openingHours) restaurant.openingHours = openingHours;
    if (closingHours) restaurant.closingHours = closingHours;

    await restaurant.save();

    sendSuccess(res, 'Restaurant updated successfully', { restaurant });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get restaurant menu items
// @route   GET /api/restaurant-owner/menu
// @access  Private (Restaurant Owner)
exports.getMenu = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const menuItems = await FoodItem.find({ restaurant: restaurant._id }).sort('category');

    sendSuccess(res, 'Menu items fetched', { menuItems, count: menuItems.length });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Add menu item
// @route   POST /api/restaurant-owner/menu
// @access  Private (Restaurant Owner)
exports.addMenuItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const menuItem = await FoodItem.create({
      ...req.body,
      restaurant: restaurant._id,
    });

    sendSuccess(res, 'Menu item added successfully', { menuItem }, 201);
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update menu item
// @route   PUT /api/restaurant-owner/menu/:id
// @access  Private (Restaurant Owner)
exports.updateMenuItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const menuItem = await FoodItem.findOne({
      _id: req.params.id,
      restaurant: restaurant._id,
    });

    if (!menuItem) {
      return sendError(res, 'Menu item not found', 404);
    }

    Object.assign(menuItem, req.body);
    await menuItem.save();

    sendSuccess(res, 'Menu item updated successfully', { menuItem });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Delete menu item
// @route   DELETE /api/restaurant-owner/menu/:id
// @access  Private (Restaurant Owner)
exports.deleteMenuItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const menuItem = await FoodItem.findOne({
      _id: req.params.id,
      restaurant: restaurant._id,
    });

    if (!menuItem) {
      return sendError(res, 'Menu item not found', 404);
    }

    await menuItem.deleteOne();

    sendSuccess(res, 'Menu item deleted successfully');
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Toggle menu item availability
// @route   PATCH /api/restaurant-owner/menu/:id/availability
// @access  Private (Restaurant Owner)
exports.toggleAvailability = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const menuItem = await FoodItem.findOne({
      _id: req.params.id,
      restaurant: restaurant._id,
    });

    if (!menuItem) {
      return sendError(res, 'Menu item not found', 404);
    }

    menuItem.isAvailable = !menuItem.isAvailable;
    await menuItem.save();

    sendSuccess(res, 'Availability updated', { menuItem });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get restaurant orders
// @route   GET /api/restaurant-owner/orders
// @access  Private (Restaurant Owner)
exports.getOrders = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const { status, page = 1, limit = 20 } = req.query;
    const query = { restaurant: restaurant._id };
    
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('user', 'firstName lastName phone')
      .populate('deliveryAddress')
      .populate('deliveryPartner', 'firstName lastName phone vehicleNumber')
      .sort('-createdAt')
      .limit(limit)
      .skip((page - 1) * limit);

    const totalOrders = await Order.countDocuments(query);

    sendSuccess(res, 'Orders fetched', {
      orders,
      totalOrders,
      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
    });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Update order status
// @route   PUT /api/restaurant-owner/orders/:id/status
// @access  Private (Restaurant Owner)
exports.updateOrderStatus = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    const order = await Order.findOne({
      _id: req.params.id,
      restaurant: restaurant._id,
    });

    if (!order) {
      return sendError(res, 'Order not found', 404);
    }

    const { status } = req.body;
    const validStatuses = ['confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery'];
    
    if (!validStatuses.includes(status)) {
      return sendError(res, 'Invalid status', 400);
    }

    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: Date.now(),
    });

    await order.save();

    sendSuccess(res, 'Order status updated', { order });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};

// @desc    Get restaurant analytics
// @route   GET /api/restaurant-owner/analytics
// @access  Private (Restaurant Owner)
exports.getAnalytics = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ addedBy: req.user.id });
    
    if (!restaurant) {
      return sendError(res, 'No restaurant found', 404);
    }

    // Total orders
    const totalOrders = await Order.countDocuments({ restaurant: restaurant._id });
    
    // Today's orders
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayOrders = await Order.countDocuments({
      restaurant: restaurant._id,
      createdAt: { $gte: todayStart },
    });

    // Revenue calculation
    const orders = await Order.find({ restaurant: restaurant._id, status: 'delivered' });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    const todayRevenue = orders
      .filter(order => order.createdAt >= todayStart)
      .reduce((sum, order) => sum + order.totalAmount, 0);

    // Popular items
    const popularItems = await FoodItem.find({ restaurant: restaurant._id })
      .sort('-orderCount')
      .limit(5);

    // Order status breakdown
    const ordersByStatus = await Order.aggregate([
      { $match: { restaurant: restaurant._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    sendSuccess(res, 'Analytics fetched', {
      totalOrders,
      todayOrders,
      totalRevenue,
      todayRevenue,
      popularItems,
      ordersByStatus,
      rating: restaurant.rating,
      totalReviews: restaurant.totalReviews,
    });
  } catch (error) {
    sendError(res, error.message, 500);
  }
};
