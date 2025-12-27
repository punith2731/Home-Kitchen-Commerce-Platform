const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { createRazorpayOrder, verifyPaymentSignature } = require('../utils/razorpay');

/**
 * Order Controller
 * Handles order operations
 */

/**
 * Create new order
 */
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { deliveryAddressId, paymentMethod, deliveryInstructions } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: userId }).populate('items.foodItem').populate('restaurant');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Generate unique order ID
    const orderId = Order.generateOrderId();

    // Create order
    const order = new Order({
      orderId,
      user: userId,
      restaurant: cart.restaurant._id,
      items: cart.items.map((item) => ({
        foodItem: item.foodItem._id,
        name: item.foodItem.name,
        price: item.price,
        quantity: item.quantity,
        selectedCustomizations: item.selectedCustomizations,
        specialInstructions: item.specialInstructions,
      })),
      subtotal: cart.subtotal,
      deliveryCharge: cart.deliveryCharge,
      platformFee: cart.platformFee,
      discount: cart.discount,
      couponCode: cart.couponCode,
      total: cart.total,
      deliveryAddress: deliveryAddressId,
      deliveryInstructions,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? 'pending' : 'pending',
      orderStatus: 'pending',
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60000), // 45 minutes from now
    });

    // Add initial status history
    order.statusHistory.push({
      status: 'pending',
      timestamp: new Date(),
      notes: 'Order placed',
    });

    if (paymentMethod === 'online') {
      // Create Razorpay order
      try {
        const razorpayOrder = await createRazorpayOrder(cart.total, orderId);
        order.razorpayOrderId = razorpayOrder.id;
      } catch (error) {
        console.error('Razorpay error:', error);
        return res.status(500).json({ error: 'Payment gateway error' });
      }
    }

    await order.save();

    // Clear cart
    await Cart.deleteOne({ user: userId });

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        orderId: order.orderId,
        razorpayOrderId: order.razorpayOrderId,
        total: order.total,
        paymentMethod: order.paymentMethod,
      },
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Error creating order' });
  }
};

/**
 * Get user's orders
 */
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: userId })
      .populate('restaurant', 'name')
      .populate('deliveryAddress')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Order.countDocuments({ user: userId });

    res.status(200).json({
      orders,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Error fetching orders' });
  }
};

/**
 * Get order by ID
 */
exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId })
      .populate('restaurant')
      .populate('user', 'firstName lastName email phone')
      .populate('deliveryAddress');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization
    if (order.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.status(200).json({ order });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Error fetching order' });
  }
};

/**
 * Verify payment and confirm order
 */
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    // Verify signature
    const isSignatureValid = verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);

    if (!isSignatureValid) {
      return res.status(400).json({ error: 'Payment verification failed' });
    }

    // Update order status
    const order = await Order.findOneAndUpdate(
      { razorpayOrderId },
      {
        paymentStatus: 'completed',
        razorpayPaymentId,
        orderStatus: 'confirmed',
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Add status to history
    order.statusHistory.push({
      status: 'confirmed',
      timestamp: new Date(),
      notes: 'Payment received',
    });

    await order.save();

    res.status(200).json({
      message: 'Payment verified successfully',
      order,
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ error: 'Error verifying payment' });
  }
};

/**
 * Cancel order
 */
exports.cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { cancellationReason } = req.body;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check if order can be cancelled
    if (['delivered', 'cancelled'].includes(order.orderStatus)) {
      return res.status(400).json({ error: 'Order cannot be cancelled' });
    }

    order.orderStatus = 'cancelled';
    order.cancellationReason = cancellationReason;

    if (order.paymentStatus === 'completed') {
      order.refundAmount = order.total;
    }

    order.statusHistory.push({
      status: 'cancelled',
      timestamp: new Date(),
      notes: cancellationReason,
    });

    await order.save();

    res.status(200).json({
      message: 'Order cancelled successfully',
      order,
    });
  } catch (error) {
    console.error('Error cancelling order:', error);
    res.status(500).json({ error: 'Error cancelling order' });
  }
};

/**
 * Update order status (admin only)
 */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, notes } = req.body;

    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.orderStatus = status;

    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();
    }

    order.statusHistory.push({
      status,
      timestamp: new Date(),
      notes: notes || '',
    });

    await order.save();

    res.status(200).json({
      message: 'Order status updated',
      order,
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Error updating order status' });
  }
};

/**
 * Add review to order
 */
exports.addReview = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { rating, review } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const order = await Order.findOneAndUpdate(
      { orderId },
      {
        rating,
        review,
        isReviewed: true,
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json({
      message: 'Review added successfully',
      order,
    });
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: 'Error adding review' });
  }
};
