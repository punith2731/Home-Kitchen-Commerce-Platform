const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const FoodItem = require('../models/FoodItem');

dotenv.config();

/**
 * Seed Database with Dummy Data
 * Run: npm run seed
 */

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mamas-kitchen');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await FoodItem.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@mamasKitchen.com',
      phone: '9876543210',
      password: 'admin123',
      role: 'admin',
    });
    console.log('✅ Admin user created');

    // Create regular users
    const users = await User.create([
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '9876543211',
        password: 'password123',
        role: 'user',
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        phone: '9876543212',
        password: 'password123',
        role: 'user',
      },
    ]);
    console.log('✅ Created 2 users');

    // Create restaurants
    const restaurants = await Restaurant.create([
      {
        name: 'Spice Route',
        description: 'Authentic North Indian cuisine with a modern twist',
        cuisine: ['North Indian', 'Continental'],
        phone: '9876543220',
        email: 'spiceroute@example.com',
        address: '123 Food Street, New Delhi, 110001',
        latitude: 28.6139,
        longitude: 77.209,
        city: 'New Delhi',
        pincode: '110001',
        deliveryTime: 30,
        deliveryCharge: 40,
        minOrderValue: 200,
        rating: 4.8,
        totalOrders: 1250,
        admin: admin._id,
        isVerified: true,
      },
      {
        name: 'Dragon Palace',
        description: 'Authentic Chinese cuisine with fresh ingredients',
        cuisine: ['Chinese', 'Fast Food'],
        phone: '9876543221',
        email: 'dragonpalace@example.com',
        address: '456 Main Street, New Delhi, 110015',
        latitude: 28.6245,
        longitude: 77.189,
        city: 'New Delhi',
        pincode: '110015',
        deliveryTime: 25,
        deliveryCharge: 30,
        minOrderValue: 150,
        rating: 4.5,
        totalOrders: 890,
        admin: admin._id,
        isVerified: true,
      },
      {
        name: 'Sweet Dreams',
        description: 'Desserts, pastries, and café beverages',
        cuisine: ['Desserts', 'Cafe'],
        phone: '9876543222',
        email: 'sweetdreams@example.com',
        address: '789 Cafe Lane, New Delhi, 110006',
        latitude: 28.628,
        longitude: 77.215,
        city: 'New Delhi',
        pincode: '110006',
        deliveryTime: 20,
        deliveryCharge: 20,
        minOrderValue: 100,
        rating: 4.9,
        totalOrders: 2105,
        admin: admin._id,
        isVerified: true,
      },
      {
        name: 'Biryani House',
        description: 'Traditional Hyderabadi and Awadhi biryani',
        cuisine: ['Biryani', 'North Indian'],
        phone: '9876543223',
        email: 'biryantihouse@example.com',
        address: '321 Heritage Street, New Delhi, 110021',
        latitude: 28.615,
        longitude: 77.195,
        city: 'New Delhi',
        pincode: '110021',
        deliveryTime: 35,
        deliveryCharge: 50,
        minOrderValue: 250,
        rating: 4.7,
        totalOrders: 1540,
        admin: admin._id,
        isVerified: true,
      },
    ]);
    console.log('✅ Created 4 restaurants');

    // Create food items
    const foodItems = await FoodItem.create([
      // Spice Route
      {
        name: 'Butter Chicken',
        description: 'Creamy tomato-based gravy with tender chicken pieces',
        category: 'Main Course',
        price: 320,
        isVegetarian: false,
        isSpicy: true,
        spicyLevel: 2,
        ingredients: ['Chicken', 'Butter', 'Cream', 'Tomato'],
        restaurant: restaurants[0]._id,
        rating: 4.8,
        orderCount: 850,
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Marinated paneer cubes in creamy spiced sauce',
        category: 'Main Course',
        price: 280,
        isVegetarian: true,
        isSpicy: true,
        spicyLevel: 2,
        ingredients: ['Paneer', 'Yogurt', 'Tomato', 'Spices'],
        restaurant: restaurants[0]._id,
        rating: 4.7,
        orderCount: 720,
      },
      {
        name: 'Naan Bread',
        description: 'Soft, fluffy Indian bread baked in clay oven',
        category: 'Sides',
        price: 80,
        isVegetarian: true,
        ingredients: ['Flour', 'Yeast', 'Butter'],
        restaurant: restaurants[0]._id,
        rating: 4.9,
        orderCount: 1200,
      },

      // Dragon Palace
      {
        name: 'Chow Mein',
        description: 'Stir-fried noodles with vegetables and sauce',
        category: 'Main Course',
        price: 220,
        isVegetarian: false,
        isSpicy: false,
        ingredients: ['Noodles', 'Vegetables', 'Soy Sauce'],
        restaurant: restaurants[1]._id,
        rating: 4.6,
        orderCount: 650,
      },
      {
        name: 'Mongolian Chicken',
        description: 'Tender chicken with scallions in sweet-spicy sauce',
        category: 'Main Course',
        price: 280,
        isVegetarian: false,
        isSpicy: true,
        spicyLevel: 2,
        ingredients: ['Chicken', 'Scallions', 'Soy Sauce'],
        restaurant: restaurants[1]._id,
        rating: 4.7,
        orderCount: 580,
      },

      // Sweet Dreams
      {
        name: 'Chocolate Cake',
        description: 'Rich, moist chocolate cake with frosting',
        category: 'Desserts',
        price: 150,
        isVegetarian: true,
        ingredients: ['Flour', 'Chocolate', 'Eggs', 'Butter'],
        restaurant: restaurants[2]._id,
        rating: 4.9,
        orderCount: 950,
      },
      {
        name: 'Espresso',
        description: 'Strong Italian coffee',
        category: 'Beverages',
        price: 60,
        isVegetarian: true,
        ingredients: ['Coffee Beans', 'Water'],
        restaurant: restaurants[2]._id,
        rating: 4.8,
        orderCount: 1100,
      },

      // Biryani House
      {
        name: 'Hyderabadi Biryani',
        description: 'Fragrant basmati rice with tender meat',
        category: 'Main Course',
        price: 380,
        isVegetarian: false,
        isSpicy: true,
        spicyLevel: 2,
        ingredients: ['Rice', 'Meat', 'Spices', 'Onions'],
        restaurant: restaurants[3]._id,
        rating: 4.9,
        orderCount: 1520,
      },
      {
        name: 'Veg Biryani',
        description: 'Vegetarian biryani with mixed vegetables',
        category: 'Main Course',
        price: 280,
        isVegetarian: true,
        isSpicy: true,
        spicyLevel: 1,
        ingredients: ['Rice', 'Vegetables', 'Spices'],
        restaurant: restaurants[3]._id,
        rating: 4.7,
        orderCount: 890,
      },
    ]);
    console.log('✅ Created 10 food items');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📧 Test Credentials:');
    console.log('    - Admin: admin@mamasKitchen.com / admin123');
    console.log('    - User: john@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
