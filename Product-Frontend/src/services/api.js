import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const instance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const signupUser = (data) => instance.post('/auth/signup', data);
export const loginUser = (data) => instance.post('/auth/login', data);

export const getProducts = () => instance.get('/products', { headers: authHeaders() });
export const addProduct = (data) => instance.post('/products', data, { headers: authHeaders() });
export const getFeaturedProducts = () => instance.get('/products/featured', { headers: authHeaders() });
export const getProductsByPrice = (value) => instance.get(`/products/price/${value}`, { headers: authHeaders() });
export const getProductsByRating = (value) => instance.get(`/products/rating/${value}`, { headers: authHeaders() });

export default {
  signupUser,
  loginUser,
  getProducts,
  addProduct,
  getFeaturedProducts,
  getProductsByPrice,
  getProductsByRating,
};
