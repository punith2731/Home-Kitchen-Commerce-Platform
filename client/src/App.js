import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import RestaurantListing from './pages/RestaurantMenu';
import MenuPage from './pages/Menu';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import AuthPage from './pages/Auth';
import ProfilePage from './pages/Profile';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';
import { useAuth } from './hooks/useAuth';

/**
 * Main App Component
 * Routing and state management
 */
function AppContent() {
  const [currentPage, setCurrentPage] = useState('auth');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [searchParams, setSearchParams] = useState({});
  const { isAuthenticated } = useAuth();

  const navigateTo = (page, params = {}) => {
    setCurrentPage(page);
    if (page === 'restaurants') {
      setSearchParams(params);
    }
  };

  const handleSelectRestaurant = (restaurantId) => {
    setSelectedRestaurant(restaurantId);
    setCurrentPage('menu');
  };

  // Protect routes
  const renderPage = () => {
    if (!isAuthenticated && ['cart', 'checkout', 'profile'].includes(currentPage)) {
      return <AuthPage onAuthSuccess={() => setCurrentPage('landing')} />;
    }

    switch (currentPage) {
      case 'landing':
        return <Landing onNavigate={navigateTo} />;
      case 'restaurants':
        return (
          <RestaurantListing
            searchParams={searchParams}
            onSelectRestaurant={handleSelectRestaurant}
          />
        );
      case 'menu':
        return (
          <MenuPage
            restaurantId={selectedRestaurant}
            onBack={() => setCurrentPage('restaurants')}
          />
        );
      case 'cart':
        return (
          <CartPage
            onCheckout={() => navigateTo('checkout')}
            onContinueShopping={() => navigateTo('restaurants')}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            onBack={() => navigateTo('cart')}
            onSuccess={() => navigateTo('profile')}
          />
        );
      case 'auth':
        return <AuthPage onAuthSuccess={() => navigateTo('landing')} />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <Landing onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={0}
        onNavigate={navigateTo}
        currentPage={currentPage}
      />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <LocationProvider>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </LocationProvider>
  );
}

export default App;
