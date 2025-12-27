const mongoose = require('mongoose');

/**
 * Restaurant Schema
 * Stores restaurant information and metadata
 */
const restaurantSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
      unique: true,
      minlength: [3, 'Name must be at least 3 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [10, 'Description must be at least 10 characters'],
    },
    cuisine: [
      {
        type: String,
        enum: ['North Indian', 'South Indian', 'Chinese', 'Continental', 'Fast Food', 'Desserts', 'Cafe', 'Bakery', 'Pizza', 'Biryani'],
      },
    ],

    // Contact Information
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^\d{10}$/, 'Phone number must be 10 digits'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      match: [/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, 'Please provide a valid email'],
    },

    // Location
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    latitude: {
      type: Number,
      required: [true, 'Latitude is required'],
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    pincode: {
      type: String,
      required: [true, 'Pincode is required'],
    },

    // Ratings and Reviews
    rating: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    totalOrders: {
      type: Number,
      default: 0,
    },

    // Delivery
    deliveryTime: {
      type: Number, // in minutes
      required: [true, 'Delivery time is required'],
      min: [10, 'Delivery time must be at least 10 minutes'],
    },
    deliveryCharge: {
      type: Number,
      default: 0,
      min: [0, 'Delivery charge cannot be negative'],
    },
    minOrderValue: {
      type: Number,
      default: 0,
      min: [0, 'Min order value cannot be negative'],
    },

    // Business Hours
    openingTime: {
      type: String,
      default: '10:00',
    },
    closingTime: {
      type: String,
      default: '23:00',
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
    closedDays: [
      {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      },
    ],

    // Media
    banner: {
      url: String,
      publicId: String,
    },
    logo: {
      url: String,
      publicId: String,
    },

    // Additional Info
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    specialOffers: [String],

    // Admin reference
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

// Index for location-based queries
restaurantSchema.index({ latitude: 1, longitude: 1 });
restaurantSchema.index({ city: 1 });
restaurantSchema.index({ cuisine: 1 });

module.exports = mongoose.model('Restaurant', restaurantSchema);
