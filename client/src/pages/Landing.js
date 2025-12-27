import React from 'react';
import { MapPin, Search, Clock, Star } from 'lucide-react';

/**
 * Landing Page Component
 * Main entry point with location selector and restaurant search
 */
const Landing = ({ onNavigate }) => {
  const [location, setLocation] = React.useState('New Delhi');
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onNavigate('restaurants', { search: searchQuery });
  };

  const popularCuisines = [
    { name: 'Pizza', icon: '🍕' },
    { name: 'Biryani', icon: '🍛' },
    { name: 'Chinese', icon: '🥢' },
    { name: 'Desserts', icon: '🍰' },
    { name: 'Fast Food', icon: '🍔' },
    { name: 'Cafe', icon: '☕' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-orange-500 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Mama's Kitchen</h1>
          <p className="text-lg opacity-90">Food delivery made delicious</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Location Selector */}
        <div className="mb-8 flex items-center gap-2 bg-white p-4 rounded-lg shadow-md max-w-md">
          <MapPin size={20} className="text-primary" />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 outline-none"
            placeholder="Enter your location"
          />
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="flex gap-2 bg-white p-3 rounded-lg shadow-lg max-w-2xl">
            <Search size={20} className="text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants, cuisines, dishes..."
              className="flex-1 outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Search
            </button>
          </div>
        </form>

        {/* Cuisines Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Popular Cuisines</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularCuisines.map((cuisine) => (
              <button
                key={cuisine.name}
                onClick={() => onNavigate('restaurants', { cuisine: cuisine.name })}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer hover:bg-gray-50"
              >
                <span className="text-3xl mb-2">{cuisine.icon}</span>
                <p className="font-semibold text-sm text-center">{cuisine.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="flex gap-4 items-start">
            <Clock className="text-primary flex-shrink-0" size={32} />
            <div>
              <h3 className="font-bold mb-2">Quick Delivery</h3>
              <p className="text-gray-600">Get your food delivered in 30-45 minutes</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <Star className="text-primary flex-shrink-0" size={32} />
            <div>
              <h3 className="font-bold mb-2">Top Rated Restaurants</h3>
              <p className="text-gray-600">Order from verified, high-quality restaurants</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <Search className="text-primary flex-shrink-0" size={32} />
            <div>
              <h3 className="font-bold mb-2">Easy Selection</h3>
              <p className="text-gray-600">Browse menus and customize your orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
