import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Wallet } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { orderAPI } from '../utils/api';

/**
 * Checkout Page Component
 * Address selection and payment integration
 */
const CheckoutPage = ({ onBack, onSuccess }) => {
  const { items, total, clearCart } = useCart();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addresses = [
    { id: 1, label: 'Home', address: '123 Main St, New Delhi, 110001' },
    { id: 2, label: 'Work', address: '456 Business Ave, New Delhi, 110015' },
  ];

  const handlePlaceOrder = async () => {
    if (!deliveryAddress) {
      setError('Please select a delivery address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderData = {
        deliveryAddressId: deliveryAddress,
        paymentMethod,
        deliveryInstructions: '',
      };

      const response = await orderAPI.create(orderData);

      if (paymentMethod === 'online') {
        // Initialize Razorpay
        // This is a simplified version. For production, implement proper Razorpay integration
        alert('Razorpay payment integration would be initialized here');
      }

      clearCart();
      onSuccess(response.order);
    } catch (err) {
      setError(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-primary hover:underline mb-8">
        <ArrowLeft size={20} />
        Back to Cart
      </button>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          {/* Delivery Address */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Delivery Address</h2>

            <div className="space-y-3">
              {addresses.map((addr) => (
                <label key={addr.id} className="flex items-start gap-3 cursor-pointer p-4 border rounded-lg hover:bg-gray-50">
                  <input
                    type="radio"
                    name="address"
                    value={addr.id}
                    checked={deliveryAddress === String(addr.id)}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="mt-1"
                  />
                  <div>
                    <p className="font-semibold">{addr.label}</p>
                    <p className="text-sm text-gray-600">{addr.address}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === 'online'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <CreditCard size={20} className="text-primary" />
                <span className="font-semibold">Online Payment (Razorpay)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer p-4 border rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <Wallet size={20} className="text-primary" />
                <span className="font-semibold">Cash on Delivery</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-2 mb-4 pb-4 border-b max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item.foodItem._id} className="flex justify-between text-sm">
                  <span>{item.foodItem.name} x{item.quantity}</span>
                  <span>₹{(item.foodItem.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-4 pb-4 border-b text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{items.reduce((sum, item) => sum + item.foodItem.price * item.quantity, 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span>₹0</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-lg mb-6 text-primary">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={loading || !deliveryAddress}
              className="w-full bg-primary text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
