import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import { Package, Star, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    loadProducts();
    // eslint-disable-next-line
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: products.length,
    featured: products.filter(p => p.featured).length,
    avgRating: products.length ? (products.reduce((acc, p) => acc + (p.rating || 0), 0) / products.length).toFixed(1) : 0
  };

  return (
    <div className="container">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="page-header"
      >
        <div className="page-title">
          <h2>Inventory Dashboard</h2>
          <p>Manage and track your product catalog in real-time</p>
        </div>
      </motion.div>

      <div className="stats-bar">
        <div className="stat-card">
          <h4>Total Products</h4>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Package color="#4f46e5" /> {stats.total}
          </p>
        </div>
        <div className="stat-card">
          <h4>Featured Items</h4>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp color="#22c55e" /> {stats.featured}
          </p>
        </div>
        <div className="stat-card">
          <h4>Avg. Rating</h4>
          <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star fill="#eab308" color="#eab308" /> {stats.avgRating}
          </p>
        </div>
      </div>

      {error && (
        <div className="error-msg" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <div className="btn btn-ghost" style={{ cursor: 'wait' }}>Loading your inventory...</div>
        </div>
      ) : (
        <div className="grid">
          {products.length === 0 && !error && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <p className="muted">Your inventory is empty. Start by adding your first product!</p>
              <Link to="/add" className="btn btn-primary" style={{ marginTop: '1rem' }}>Add Product</Link>
            </div>
          )}
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

