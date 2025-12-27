const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');

/**
 * Cart Controller
 * Handles shopping cart operations
 */

/**
 * Get user's cart
 */
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.userId;

    let cart = await Cart.findOne({ user: userId }).populate('restaurant').populate('items.foodItem');

    if (!cart) {
      cart = await Cart.create({ user: userId });
    }

    res.status(200).json({ cart });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Error fetching cart' });
  }
};

/**
 * Add item to cart
 */
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { foodItemId, quantity, restaurantId, selectedCustomizations, specialInstructions } = req.body;

    // Validation
    if (!foodItemId || !quantity || !restaurantId) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    // Get food item details
    const foodItem = await FoodItem.findById(foodItemId);
    if (!foodItem) {
      return res.status(404).json({ error: 'Food item not found' });
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId });
    }

    // Check if adding from different restaurant
    if (cart.restaurant && cart.restaurant.toString() !== restaurantId) {
      // Clear previous items
      cart.items = [];
    }

    cart.restaurant = restaurantId;

    // Check if item already exists
    const existingItem = cart.items.find((item) => item.foodItem.toString() === foodItemId);

    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
    } else {
      cart.items.push({
        foodItem: foodItemId,
        quantity: parseInt(quantity),
        price: foodItem.price,
        selectedCustomizations: selectedCustomizations || [],
        specialInstructions,
      });
    }

    // Calculate totals
    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      message: 'Item added to cart',
      cart: await cart.populate('items.foodItem'),
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Error adding to cart' });
  }
};

/**
 * Update cart item quantity
 */
exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { foodItemId, quantity } = req.body;

    if (!foodItemId || quantity === undefined) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const item = cart.items.find((item) => item.foodItem.toString() === foodItemId);

    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      cart.items = cart.items.filter((item) => item.foodItem.toString() !== foodItemId);
    } else {
      item.quantity = quantity;
    }

    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      message: 'Cart updated',
      cart: await cart.populate('items.foodItem'),
    });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Error updating cart' });
  }
};

/**
 * Remove item from cart
 */
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { foodItemId } = req.body;

    if (!foodItemId) {
      return res.status(400).json({ error: 'Food item ID is required' });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item.foodItem.toString() !== foodItemId);

    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      message: 'Item removed from cart',
      cart: await cart.populate('items.foodItem'),
    });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Error removing from cart' });
  }
};

/**
 * Clear cart
 */
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = [];
    cart.subtotal = 0;
    cart.total = 0;
    cart.discount = 0;

    await cart.save();

    res.status(200).json({ message: 'Cart cleared', cart });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Error clearing cart' });
  }
};

/**
 * Apply coupon
 */
exports.applyCoupon = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { couponCode } = req.body;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    // TODO: Implement coupon logic
    // For now, just apply a static discount
    cart.couponCode = couponCode;
    cart.discount = 50; // Example discount

    calculateCartTotals(cart);
    await cart.save();

    res.status(200).json({
      message: 'Coupon applied',
      cart: await cart.populate('items.foodItem'),
    });
  } catch (error) {
    console.error('Error applying coupon:', error);
    res.status(500).json({ error: 'Error applying coupon' });
  }
};

/**
 * Calculate cart totals
 */
const calculateCartTotals = (cart) => {
  let subtotal = 0;

  cart.items.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    // Add customization costs
    if (item.selectedCustomizations && item.selectedCustomizations.length > 0) {
      item.selectedCustomizations.forEach((custom) => {
        subtotal += custom.price * item.quantity;
      });
    }
  });

  cart.subtotal = subtotal;
  cart.deliveryCharge = subtotal > 0 ? (cart.deliveryCharge || 0) : 0;
  cart.platformFee = subtotal > 0 ? 0 : 0; // Platform fee can be added as needed
  cart.total = subtotal + cart.deliveryCharge + cart.platformFee - cart.discount;
};
