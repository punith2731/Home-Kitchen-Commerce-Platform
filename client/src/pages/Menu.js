import React, { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { foodAPI } from '../utils/api';
import { useCart } from '../hooks/useCart';

/**
 * Menu Page Component
 * Display restaurant menu with food items
 */
const MenuPage = ({ restaurantId, onBack }) => {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Main Course');
  const { addToCart } = useCart();

  const categories = ['Main Course', 'Appetizers', 'Desserts', 'Beverages'];

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        setLoading(true);
        const data = await foodAPI.getAll({ restaurantId });
        setFoodItems(data.foodItems);
      } catch (error) {
        console.error('Error fetching food items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, [restaurantId]);

  const filteredItems = foodItems.filter((item) => item.category === selectedCategory);

  if (loading) {
    return <div className="text-center py-8">Loading menu...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={onBack} className="mb-6 text-primary hover:underline">
        ← Back
      </button>

      {/* Categories */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap font-semibold transition ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-white border border-gray-300 hover:border-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Food Items Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <FoodCard
            key={item._id}
            item={item}
            restaurantId={restaurantId}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Food Item Card Component
 */
const FoodCard = ({ item, restaurantId, onAddToCart }) => {
  const [quantity, setQuantity] = useState(0);

  const handleAdd = () => {
    setQuantity(quantity + 1);
    onAddToCart(item, 1);
  };

  const handleRemove = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      {/* Image */}
      <div className="h-40 bg-gray-200 overflow-hidden">
        <img
          src={item.image?.url || 'https://via.placeholder.com/300x200'}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold">{item.name}</h3>
          {item.isVegetarian && <span className="text-green-600 text-sm">🥬 Veg</span>}
        </div>

        <p className="text-sm text-gray-600 mb-3">{item.description}</p>

        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">₹{item.price}</span>
          {quantity === 0 ? (
            <button
              onClick={handleAdd}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
            >
              <Plus size={18} />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-primary text-white rounded-lg">
              <button onClick={handleRemove} className="p-2 hover:bg-orange-600">
                <Minus size={18} />
              </button>
              <span className="w-8 text-center font-bold">{quantity}</span>
              <button onClick={handleAdd} className="p-2 hover:bg-orange-600">
                <Plus size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
