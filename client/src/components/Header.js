import React from 'react';
import { ShoppingCart, User, LogOut, Home } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

/**
 * Header/Navbar Component
 */
const Header = ({ cartCount, onNavigate, currentPage }) => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('landing')}
          className="text-2xl font-bold text-primary flex items-center gap-2 hover:opacity-80 transition"
        >
          <Home size={28} />
          Mama's Kitchen
        </button>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8">
          <button
            onClick={() => onNavigate('landing')}
            className={`font-semibold transition ${
              currentPage === 'landing' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('restaurants')}
            className={`font-semibold transition ${
              currentPage === 'restaurants' ? 'text-primary' : 'text-gray-600 hover:text-primary'
            }`}
          >
            Restaurants
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              {/* Cart */}
              <button
                onClick={() => onNavigate('cart')}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <ShoppingCart size={24} className="text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              <div className="relative group">
                <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition">
                  <User size={24} className="text-gray-700" />
                  <span className="hidden md:inline text-sm font-semibold text-gray-700">
                    {user?.firstName}
                  </span>
                </button>

                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                  <button
                    onClick={() => onNavigate('profile')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 font-semibold text-sm"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      onNavigate('landing');
                    }}
                    className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 text-red-600 font-semibold text-sm border-t"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <button
              onClick={() => onNavigate('auth')}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition font-semibold"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
