const FoodItem = require('../models/FoodItem');
const Restaurant = require('../models/Restaurant');

/**
 * Food Item Controller
 * Handles food item operations
 */

/**
 * Get all food items with filters
 */
exports.getAllFoodItems = async (req, res) => {
  try {
    const { restaurantId, category, isVegetarian, search, limit = 20, page = 1 } = req.query;

    let filter = { isAvailable: true };

    if (restaurantId) filter.restaurant = restaurantId;
    if (category) filter.category = category;
    if (isVegetarian !== undefined) filter.isVegetarian = isVegetarian === 'true';
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const foodItems = await FoodItem.find(filter)
      .populate('restaurant', 'name')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ orderCount: -1, rating: -1 });

    const total = await FoodItem.countDocuments(filter);

    res.status(200).json({
      foodItems,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    console.error('Error fetching food items:', error);
    res.status(500).json({ error: 'Error fetching food items' });
  }
};

/**
 * Get food item by ID
 */
exports.getFoodItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const foodItem = await FoodItem.findById(id).populate('restaurant');

    if (!foodItem) {
      return res.status(404).json({ error: 'Food item not found' });
    }

    res.status(200).json({ foodItem });
  } catch (error) {
    console.error('Error fetching food item:', error);
    res.status(500).json({ error: 'Error fetching food item' });
  }
};

/**
 * Create food item (admin only)
 */
exports.createFoodItem = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      price,
      isVegetarian,
      isSpicy,
      spicyLevel,
      ingredients,
      restaurantId,
      customizations,
    } = req.body;

    // Validation
    if (!name || !description || !category || !price || !restaurantId) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    // Check if restaurant exists
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    const foodItem = new FoodItem({
      name,
      description,
      category,
      price,
      isVegetarian,
      isSpicy,
      spicyLevel,
      ingredients,
      restaurant: restaurantId,
      customizations: customizations || [],
    });

    await foodItem.save();

    res.status(201).json({
      message: 'Food item created successfully',
      foodItem,
    });
  } catch (error) {
    console.error('Error creating food item:', error);
    res.status(500).json({ error: 'Error creating food item' });
  }
};

/**
 * Update food item (admin only)
 */
exports.updateFoodItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const foodItem = await FoodItem.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!foodItem) {
      return res.status(404).json({ error: 'Food item not found' });
    }

    res.status(200).json({
      message: 'Food item updated successfully',
      foodItem,
    });
  } catch (error) {
    console.error('Error updating food item:', error);
    res.status(500).json({ error: 'Error updating food item' });
  }
};

/**
 * Delete food item (admin only)
 */
exports.deleteFoodItem = async (req, res) => {
  try {
    const { id } = req.params;

    const foodItem = await FoodItem.findByIdAndDelete(id);

    if (!foodItem) {
      return res.status(404).json({ error: 'Food item not found' });
    }

    res.status(200).json({ message: 'Food item deleted successfully' });
  } catch (error) {
    console.error('Error deleting food item:', error);
    res.status(500).json({ error: 'Error deleting food item' });
  }
};

/**
 * Get popular food items
 */
exports.getPopularFoodItems = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const foodItems = await FoodItem.find({ isAvailable: true })
      .populate('restaurant', 'name')
      .sort({ orderCount: -1 })
      .limit(parseInt(limit));

    res.status(200).json({ foodItems });
  } catch (error) {
    console.error('Error fetching popular items:', error);
    res.status(500).json({ error: 'Error fetching popular items' });
  }
};
