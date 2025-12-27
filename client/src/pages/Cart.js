import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../hooks/useCart';

/**
 * Cart Page Component
 */
const CartPage = ({ onCheckout, onContinueShopping }) => {
  const { items, subtotal, deliveryCharge, discount, total, removeFromCart, updateQuantity } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <button
          onClick={onContinueShopping}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            {items.map((item) => (
              <CartItem
                key={item.foodItem._id}
                item={item}
                onRemove={() => removeFromCart(item.foodItem._id)}
                onUpdateQuantity={(qty) => updateQuantity(item.foodItem._id, qty)}
              />
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h2 className="font-bold text-lg mb-4">Price Breakdown</h2>

            <div className="space-y-3 mb-4 pb-4 border-b">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span>₹{deliveryCharge}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Platform Fee</span>
                <span>₹0</span>
              </div>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600 mb-4">
                <span>Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}

            <div className="flex justify-between font-bold text-lg mb-6 text-primary">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full bg-primary text-white py-3 rounded-lg hover:bg-orange-600 transition font-semibold"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={onContinueShopping}
              className="w-full mt-2 border border-primary text-primary py-3 rounded-lg hover:bg-orange-50 transition font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Cart Item Component
 */
const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  return (
    <div className="flex gap-4 p-4 border-b last:border-b-0 hover:bg-gray-50 transition">
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
        <img
          src={item.foodItem.image?.url || 'https://via.placeholder.com/100'}
          alt={item.foodItem.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1">
        <h3 className="font-semibold mb-1">{item.foodItem.name}</h3>
        <p className="text-sm text-gray-600 mb-2">₹{item.price}</p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 w-fit bg-gray-100 rounded-lg">
          <button
            onClick={() => onUpdateQuantity(item.quantity - 1)}
            className="p-1 hover:bg-gray-200"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center font-semibold">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.quantity + 1)}
            className="p-1 hover:bg-gray-200"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Price & Remove */}
      <div className="flex flex-col items-end justify-between">
        <span className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</span>
        <button
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 p-2"
          title="Remove item"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartPage;
