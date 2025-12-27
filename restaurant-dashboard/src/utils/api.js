import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('restaurant_token');
  return { Authorization: `Bearer ${token}` };
};

export const restaurantAPI = {
  getMyRestaurant: () => axios.get(`${API_URL}/restaurant-owner/my-restaurant`, { headers: getAuthHeaders() }),
  updateRestaurant: (data) => axios.put(`${API_URL}/restaurant-owner/restaurant`, data, { headers: getAuthHeaders() }),
  getMenu: () => axios.get(`${API_URL}/restaurant-owner/menu`, { headers: getAuthHeaders() }),
  addMenuItem: (data) => axios.post(`${API_URL}/restaurant-owner/menu`, data, { headers: getAuthHeaders() }),
  updateMenuItem: (id, data) => axios.put(`${API_URL}/restaurant-owner/menu/${id}`, data, { headers: getAuthHeaders() }),
  deleteMenuItem: (id) => axios.delete(`${API_URL}/restaurant-owner/menu/${id}`, { headers: getAuthHeaders() }),
  toggleAvailability: (id) => axios.patch(`${API_URL}/restaurant-owner/menu/${id}/availability`, {}, { headers: getAuthHeaders() }),
  getOrders: (params) => axios.get(`${API_URL}/restaurant-owner/orders`, { params, headers: getAuthHeaders() }),
  updateOrderStatus: (id, status) => axios.put(`${API_URL}/restaurant-owner/orders/${id}/status`, { status }, { headers: getAuthHeaders() }),
  getAnalytics: () => axios.get(`${API_URL}/restaurant-owner/analytics`, { headers: getAuthHeaders() }),
};
