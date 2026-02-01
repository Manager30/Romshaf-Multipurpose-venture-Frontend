import axios from 'axios';


const API_BASE_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api` 
  : 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true 
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authAPI = {
  userSignup: (email, password, fullName, phone) =>
    api.post('/auth/signup', { email, password, fullName, phone }),
    
  userLogin: (email, password) =>
    api.post('/auth/login', { email, password }),
    
  adminSignup: (email, password, fullName, passkey) =>
    api.post('/admin/signup', { email, password, fullName, passkey }),
    
  adminLogin: (email, password) =>
    api.post('/admin/login', { email, password }),
    
  getCurrentUser: () => api.get('/auth/me')
};

export const productAPI = {
  getAllProducts: (category, search, sort) =>
    api.get('/products', { params: { category, search, sort } }),

  getProductById: (id) => api.get(`/products/${id}`),

  getCategories: () => api.get('/products/categories/all'),

  addProduct: (productData) => api.post('/admin/products', productData),

  updateProduct: (id, productData) => api.put(`/admin/products/${id}`, productData),

  deleteProduct: (id) => api.delete(`/admin/products/${id}`)
};

export const cartAPI = {
  getCart: () => api.get('/cart'),
  
  addToCart: (productId, quantity) =>
    api.post('/cart/add', { productId, quantity }),
    
  updateCartItem: (productId, quantity) =>
    api.put(`/cart/update/${productId}`, { quantity }),
    
  removeFromCart: (productId) =>
    api.delete(`/cart/remove/${productId}`),
    
  clearCart: () => api.delete('/cart/clear')
};

export const orderAPI = {
  createOrder: (items, totalAmount, deliveryAddress, phone) =>
    api.post('/orders/create', { items, totalAmount, deliveryAddress, phone }),
    
  getUserOrders: () => api.get('/orders'),
  
  getOrderById: (orderId) => api.get(`/orders/${orderId}`)
};

export const contactAPI = {
  submitForm: (name, email, phone, subject, message, type) =>
    api.post('/contact/submit', { name, email, phone, subject, message, type })
};

export const paymentAPI = {
  initializePayment: (email, amount, orderId) =>
    api.post('/payment/initialize', { email, amount, orderId }),
    
  verifyPayment: (reference) =>
    api.get(`/payment/verify/${reference}`)
};

export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getMessages: () => api.get('/admin/messages')
};

export default api;