import React, { useState, useEffect } from 'react';
import { Star, Clock, Flame } from 'lucide-react';
import { restaurantAPI } from '../utils/api';

/**
 * Restaurant Listing Page
 * Displays restaurants with filters and sorting
 */
const RestaurantListing = ({ searchParams, onSelectRestaurant }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    minRating: 0,
    sortBy: 'rating',
    vegetarian: false,
  });

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const data = await restaurantAPI.getAll(searchParams);
        setRestaurants(data.restaurants);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [searchParams]);

  const filteredRestaurants = restaurants.filter(
    (r) => r.rating >= filters.minRating
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-500">Loading restaurants...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h3 className="font-bold mb-4">Filters</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Minimum Rating</label>
            <select
              value={filters.minRating}
              onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}
              className="w-full border rounded px-3 py-2"
            >
              <option value={0}>All Ratings</option>
              <option value={4}>4 & above</option>
              <option value={4.5}>4.5 & above</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="rating">Popularity</option>
              <option value="delivery">Delivery Time</option>
              <option value="name">Name</option>
            </select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.vegetarian}
                onChange={(e) => setFilters({ ...filters, vegetarian: e.target.checked })}
              />
              <span className="text-sm font-semibold">Veg Only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Restaurants Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          No restaurants found matching your criteria
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <div
              key={restaurant._id}
              onClick={() => onSelectRestaurant(restaurant._id)}
              className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer overflow-hidden"
            >
              {/* Banner */}
              <div className="h-48 bg-gradient-to-r from-primary to-orange-500 relative">
                <img
                  src={restaurant.banner?.url || 'https://via.placeholder.com/400x200'}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.cuisine?.join(', ')}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded">
                    <Star size={16} className="fill-green-600 text-green-600" />
                    <span className="font-semibold text-sm">{restaurant.rating}</span>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex gap-4 text-sm text-gray-600 mt-4 pt-4 border-t">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    {restaurant.deliveryTime} mins
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame size={16} />
                    {restaurant.totalOrders} orders
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantListing;
