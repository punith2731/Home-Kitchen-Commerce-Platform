const mongoose = require('mongoose');

/**
 * Food Item Schema
 * Stores food items for each restaurant
 */
const foodItemSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Appetizers', 'Main Course', 'Sides', 'Desserts', 'Beverages', 'Soups', 'Salads'],
    },

    // Pricing
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },

    // Dietary Information
    isVegetarian: {
      type: Boolean,
      required: [true, 'Vegetarian status is required'],
    },
    isSpicy: {
      type: Boolean,
      default: false,
    },
    spicyLevel: {
      type: Number,
      enum: [0, 1, 2, 3], // 0 = not spicy, 3 = very spicy
      default: 0,
    },

    // Ingredients
    ingredients: [String],

    // Nutritional Information
    calories: Number,
    protein: Number, // in grams
    carbs: Number,
    fat: Number,

    // Media
    image: {
      url: String,
      publicId: String,
    },

    // Restaurant Reference
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant is required'],
    },

    // Availability
    isAvailable: {
      type: Boolean,
      default: true,
    },
    preparationTime: {
      type: Number, // in minutes
      default: 15,
    },

    // Ratings and Reviews
    rating: {
      type: Number,
      default: 0,
      min: [0, 'Rating cannot be negative'],
      max: [5, 'Rating cannot exceed 5'],
    },
    reviewCount: {
      type: Number,
      default: 0,
    },

    // Customizations
    customizations: [
      {
        name: String,
        options: [
          {
            name: String,
            price: Number,
          },
        ],
      },
    ],

    // Popularity
    orderCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for restaurant queries
foodItemSchema.index({ restaurant: 1 });
foodItemSchema.index({ category: 1 });
foodItemSchema.index({ isVegetarian: 1 });

module.exports = mongoose.model('FoodItem', foodItemSchema);
