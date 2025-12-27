const Restaurant = require('../models/Restaurant');

/**
 * Restaurant Controller
 * Handles restaurant operations
 */

/**
 * Get all restaurants with filters
 */
exports.getAllRestaurants = async (req, res) => {
  try {
    const { city, cuisine, minRating, search, limit = 10, page = 1 } = req.query;

    let filter = { isActive: true };

    if (city) filter.city = city;
    if (cuisine) filter.cuisine = { $in: [cuisine] };
    if (minRating) filter.rating = { $gte: parseFloat(minRating) };
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const restaurants = await Restaurant.find(filter)
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ rating: -1 });

    const total = await Restaurant.countDocuments(filter);

    res.status(200).json({
      restaurants,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Error fetching restaurants' });
  }
};

/**
 * Get restaurant by ID
 */
exports.getRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.status(200).json({ restaurant });
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Error fetching restaurant' });
  }
};

/**
 * Create restaurant (admin only)
 */
exports.createRestaurant = async (req, res) => {
  try {
    const {
      name,
      description,
      cuisine,
      phone,
      email,
      address,
      latitude,
      longitude,
      city,
      pincode,
      deliveryTime,
      deliveryCharge,
      minOrderValue,
    } = req.body;

    // Validation
    if (!name || !description || !phone || !email || !address || !latitude || !longitude) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    // Check if restaurant already exists
    const existingRestaurant = await Restaurant.findOne({ name, city });
    if (existingRestaurant) {
      return res.status(400).json({ error: 'Restaurant already exists in this city' });
    }

    const restaurant = new Restaurant({
      name,
      description,
      cuisine: Array.isArray(cuisine) ? cuisine : [cuisine],
      phone,
      email,
      address,
      latitude,
      longitude,
      city,
      pincode,
      deliveryTime,
      deliveryCharge,
      minOrderValue,
      admin: req.user.userId,
    });

    await restaurant.save();

    res.status(201).json({
      message: 'Restaurant created successfully',
      restaurant,
    });
  } catch (error) {
    console.error('Error creating restaurant:', error);
    res.status(500).json({ error: 'Error creating restaurant' });
  }
};

/**
 * Update restaurant (admin only)
 */
exports.updateRestaurant = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const restaurant = await Restaurant.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.status(200).json({
      message: 'Restaurant updated successfully',
      restaurant,
    });
  } catch (error) {
    console.error('Error updating restaurant:', error);
    res.status(500).json({ error: 'Error updating restaurant' });
  }
};

/**
 * Delete restaurant (admin only)
 */
exports.deleteRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByIdAndDelete(id);

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.status(200).json({ message: 'Restaurant deleted successfully' });
  } catch (error) {
    console.error('Error deleting restaurant:', error);
    res.status(500).json({ error: 'Error deleting restaurant' });
  }
};

/**
 * Get restaurants by location (nearby)
 */
exports.getNearbyRestaurants = async (req, res) => {
  try {
    const { latitude, longitude, radius = 5 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    // Simple distance-based filter
    // For production, use MongoDB geospatial queries
    const restaurants = await Restaurant.find({
      isActive: true,
      latitude: {
        $gte: parseFloat(latitude) - radius / 111,
        $lte: parseFloat(latitude) + radius / 111,
      },
      longitude: {
        $gte: parseFloat(longitude) - radius / 111,
        $lte: parseFloat(longitude) + radius / 111,
      },
    }).limit(20);

    res.status(200).json({ restaurants });
  } catch (error) {
    console.error('Error fetching nearby restaurants:', error);
    res.status(500).json({ error: 'Error fetching nearby restaurants' });
  }
};
