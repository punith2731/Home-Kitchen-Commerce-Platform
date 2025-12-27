import React, { useState, useEffect, useContext } from 'react';
import { restaurantAPI } from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { TrendingUp, DollarSign, ShoppingBag, Star } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await restaurantAPI.getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '2rem' }}>
        Dashboard
      </h1>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Total Orders</p>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>{analytics?.totalOrders || 0}</p>
            </div>
            <ShoppingBag size={40} color="#f97316" />
          </div>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Today's Orders</p>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>{analytics?.todayOrders || 0}</p>
            </div>
            <TrendingUp size={40} color="#10b981" />
          </div>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Total Revenue</p>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>₹{analytics?.totalRevenue || 0}</p>
            </div>
            <DollarSign size={40} color="#3b82f6" />
          </div>
        </div>

        <div style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Rating</p>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827' }}>{analytics?.rating?.toFixed(1) || '0.0'}</p>
            </div>
            <Star size={40} color="#fbbf24" fill="#fbbf24" />
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '1rem' }}>Restaurant Information</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Name</p>
            <p style={{ fontWeight: '500' }}>{user?.name}</p>
          </div>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Cuisine</p>
            <p style={{ fontWeight: '500' }}>{user?.cuisine?.join(', ')}</p>
          </div>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Phone</p>
            <p style={{ fontWeight: '500' }}>{user?.phone}</p>
          </div>
          <div>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Delivery Time</p>
            <p style={{ fontWeight: '500' }}>{user?.deliveryTime} mins</p>
          </div>
        </div>
      </div>

      {/* Popular Items */}
      {analytics?.popularItems?.length > 0 && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '1rem' }}>Popular Items</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {analytics.popularItems.map((item) => (
              <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '6px' }}>
                <div>
                  <p style={{ fontWeight: '500' }}>{item.name}</p>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>Orders: {item.orderCount || 0}</p>
                </div>
                <p style={{ fontWeight: 'bold', color: '#f97316' }}>₹{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
