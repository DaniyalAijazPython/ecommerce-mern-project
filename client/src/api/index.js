import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ────────────────────────────────────────────────────────────────────
export const loginUser   = (data) => API.post('/auth/login', data);
export const signupUser  = (data) => API.post('/auth/signup', data);
export const getMe       = ()     => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/profile', data);

// ─── Products ────────────────────────────────────────────────────────────────
export const fetchProducts  = (params) => API.get('/products', { params });
export const fetchProduct   = (id)     => API.get(`/products/${id}`);
export const fetchFeatured  = ()       => API.get('/products/featured');
export const addProduct     = (data)   => API.post('/products', data);
export const updateProduct  = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct  = (id)    => API.delete(`/products/${id}`);

// ─── Cart ─────────────────────────────────────────────────────────────────────
export const getCart        = ()                    => API.get('/cart');
export const addToCart      = (productId, qty = 1)  => API.post('/cart', { productId, qty });
export const updateCartItem = (productId, qty)      => API.put(`/cart/${productId}`, { qty });
export const removeFromCart = (productId)           => API.delete(`/cart/${productId}`);
export const clearCart      = ()                    => API.delete('/cart');

export default API;
