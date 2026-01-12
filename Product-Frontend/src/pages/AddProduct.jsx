import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addProduct } from '../services/api';
import { PackagePlus, ArrowLeft, Save } from 'lucide-react';
import { motion } from 'framer-motion';

const AddProduct = () => {
  const [form, setForm] = useState({ productId: '', name: '', price: '', featured: false, rating: '', company: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) navigate('/login');
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    if (!form.productId || !form.name || !form.price || !form.company) return 'All required fields must be filled';
    if (!/^[0-9]+(\.[0-9]+)?$/.test(form.price)) return 'Price must be a valid number';
    const r = parseFloat(form.rating);
    if (form.rating !== '' && (isNaN(r) || r < 0 || r > 5)) return 'Rating must be a decimal between 0 and 5';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const v = validate();
    if (v) return setError(v);

    setLoading(true);
    try {
      const payload = { ...form, price: parseFloat(form.price), rating: form.rating === '' ? undefined : parseFloat(form.rating) };
      await addProduct(payload);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create product. Check if ID is unique.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem' }}>
        <ArrowLeft size={18} /> Back
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="form-container"
        style={{ marginTop: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
          <div style={{ background: '#eef2ff', padding: '10px', borderRadius: '10px', color: '#4f46e5' }}>
            <PackagePlus size={24} />
          </div>
          <h2 style={{ margin: 0 }}>Register New Product</h2>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {error && <div className="error-msg">{error}</div>}
          
          <div className="form-group">
            <label>Product Identifier (ID) *</label>
            <input name="productId" value={form.productId} onChange={handleChange} placeholder="e.g. PRD-001" />
          </div>

          <div className="form-group">
            <label>Product Name *</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter product name" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Price ($) *</label>
              <input name="price" value={form.price} onChange={handleChange} placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Rating (0.0 - 5.0)</label>
              <input name="rating" value={form.rating} onChange={handleChange} placeholder="4.5" />
            </div>
          </div>

          <div className="form-group">
            <label>Manufacturing Company *</label>
            <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" />
          </div>

          <div className="form-group checkbox-group">
            <input name="featured" type="checkbox" checked={form.featured} onChange={handleChange} id="featured-check" />
            <label htmlFor="featured-check" style={{ cursor: 'pointer' }}>Mark as Featured Product</label>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: '1rem', justifyContent: 'center' }}>
            {loading ? 'Creating...' : <><Save size={18} /> Save Product</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddProduct;

