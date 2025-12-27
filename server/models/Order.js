const mongoose = require('mongoose');

/**
 * Order Schema
 * Stores order information and status
 */
const orderSchema = new mongoose.Schema(
  {
    // Order Basic Info
    orderId: {
      type: String,
      unique: true,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant is required'],
    },

    // Order Items
    items: [
      {
        foodItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'FoodItem',
        },
        name: String,
        price: Number,
        quantity: Number,
        selectedCustomizations: [
          {
            name: String,
            option: String,
            price: Number,
          },
        ],
        specialInstructions: String,
      },
    ],

    // Pricing
    subtotal: {
      type: Number,
      required: true,
    },
    deliveryCharge: {
      type: Number,
      default: 0,
    },
    platformFee: {
      type: Number,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
    },
    couponCode: String,
    total: {
      type: Number,
      required: true,
    },

    // Delivery Details
    deliveryAddress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Address',
      required: [true, 'Delivery address is required'],
    },
    deliveryInstructions: String,
    deliveryPartner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DeliveryPartner',
    },

    // Payment Details
    paymentMethod: {
      type: String,
      enum: ['online', 'cash'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    razorpayOrderId: String,
    razorpayPaymentId: String,

    // Order Status
    orderStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered', 'cancelled'],
      default: 'pending',
    },
    statusHistory: [
      {
        status: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
        notes: String,
      },
    ],

    // Estimated Delivery
    estimatedDeliveryTime: Date,
    actualDeliveryTime: Date,

    // Ratings and Reviews
    rating: Number,
    review: String,
    isReviewed: {
      type: Boolean,
      default: false,
    },

    // Cancellation
    cancellationReason: String,
    refundAmount: Number,
  },
  { timestamps: true }
);

/**
 * Generate unique order ID
 */
orderSchema.statics.generateOrderId = function () {
  return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
};

module.exports = mongoose.model('Order', orderSchema);
