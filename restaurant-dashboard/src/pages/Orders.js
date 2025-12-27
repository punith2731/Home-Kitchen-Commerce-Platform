import React, { useState, useEffect } from 'react';
import { restaurantAPI } from '../utils/api';
import { Clock, CheckCircle, Truck, XCircle } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const { data } = await restaurantAPI.getOrders(params);
      setOrders(data.orders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await restaurantAPI.updateOrderStatus(id, status);
      fetchOrders();
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#fbbf24',
      confirmed: '#3b82f6',
      preparing: '#8b5cf6',
      ready_for_pickup: '#10b981',
      out_for_delivery: '#06b6d4',
      delivered: '#22c55e',
      cancelled: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    if (status === 'delivered') return <CheckCircle size={20} />;
    if (status === 'cancelled') return <XCircle size={20} />;
    if (status === 'out_for_delivery') return <Truck size={20} />;
    return <Clock size={20} />;
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '1rem' }}>Orders</h1>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['', 'confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'delivered'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: statusFilter === status ? '#f97316' : 'white',
                color: statusFilter === status ? 'white' : '#374151',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {status === '' ? 'All' : status.replace(/_/g, ' ').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {orders.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>No orders found</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {orders.map((order) => (
            <div key={order._id} style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <p style={{ fontWeight: 'bold', fontSize: '16px' }}>Order #{order.orderId}</p>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: getStatusColor(order.status), color: 'white', padding: '0.5rem 1rem', borderRadius: '6px' }}>
                  {getStatusIcon(order.status)}
                  <span style={{ fontWeight: '500' }}>{order.status.replace(/_/g, ' ').toUpperCase()}</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '1rem', marginBottom: '1rem' }}>
                <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Customer: {order.user?.firstName} {order.user?.lastName}</p>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>Phone: {order.user?.phone}</p>
                <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '0.5rem' }}>
                  Address: {order.deliveryAddress?.address}, {order.deliveryAddress?.city}
                </p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Items:</p>
                {order.items?.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <span>{item.name} x {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e5e7eb', paddingTop: '1rem' }}>
                <div>
                  <p style={{ fontWeight: 'bold', fontSize: '18px', color: '#f97316' }}>Total: ₹{order.total}</p>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Payment: {order.paymentMethod}</p>
                </div>
                {order.status !== 'delivered' && order.status !== 'cancelled' && (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => updateStatus(order._id, 'preparing')}
                        style={{ padding: '0.5rem 1rem', backgroundColor: '#8b5cf6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Start Preparing
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => updateStatus(order._id, 'ready_for_pickup')}
                        style={{ padding: '0.5rem 1rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Ready for Pickup
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
