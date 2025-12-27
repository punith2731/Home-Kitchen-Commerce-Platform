/**
 * API Helper Functions
 * Centralized API calls with token management
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: getAuthHeader(),
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API calls
export const authAPI = {
  login: (email, password) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  signup: (userData) =>
    apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  getCurrentUser: () => apiCall('/auth/me'),
  updateProfile: (userData) =>
    apiCall('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),
};

// Restaurant API calls
export const restaurantAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/restaurants?${query}`);
  },
  getById: (id) => apiCall(`/restaurants/${id}`),
  getNearby: (params) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/restaurants/nearby?${query}`);
  },
  create: (data) =>
    apiCall('/restaurants', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiCall(`/restaurants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) =>
    apiCall(`/restaurants/${id}`, {
      method: 'DELETE',
    }),
};

// Food API calls
export const foodAPI = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/food?${query}`);
  },
  getById: (id) => apiCall(`/food/${id}`),
  getPopular: () => apiCall('/food/popular/list'),
  create: (data) =>
    apiCall('/food', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    apiCall(`/food/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id) =>
    apiCall(`/food/${id}`, {
      method: 'DELETE',
    }),
};

// Cart API calls
export const cartAPI = {
  getCart: () => apiCall('/cart'),
  addItem: (data) =>
    apiCall('/cart/add', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateItem: (data) =>
    apiCall('/cart/update', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  removeItem: (foodItemId) =>
    apiCall('/cart/remove', {
      method: 'DELETE',
      body: JSON.stringify({ foodItemId }),
    }),
  clearCart: () =>
    apiCall('/cart', {
      method: 'DELETE',
    }),
  applyCoupon: (couponCode) =>
    apiCall('/cart/coupon', {
      method: 'POST',
      body: JSON.stringify({ couponCode }),
    }),
};

// Order API calls
export const orderAPI = {
  create: (data) =>
    apiCall('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getAll: (params) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/orders?${query}`);
  },
  getById: (orderId) => apiCall(`/orders/${orderId}`),
  verifyPayment: (data) =>
    apiCall('/orders/verify-payment', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  cancel: (orderId, reason) =>
    apiCall(`/orders/${orderId}/cancel`, {
      method: 'PUT',
      body: JSON.stringify({ cancellationReason: reason }),
    }),
  addReview: (orderId, data) =>
    apiCall(`/orders/${orderId}/review`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
