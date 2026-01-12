import React from 'react';
import { Star, Building2, Calendar, Hash } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { productId, name, price, featured, rating, company, createdAt } = product;
  const date = new Date(createdAt).toLocaleDateString();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      {featured && <div className="badge badge-featured" style={{ position: 'absolute', right: '1.5rem', top: '1.5rem' }}>Featured</div>}
      
      <div className="card-header">
        <p className="muted small" style={{ marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Hash size={12} /> {productId}
        </p>
        <h3 style={{ margin: '0 0 1rem 0' }}>{name}</h3>
      </div>

      <div className="price-tag">${price.toLocaleString()}</div>
      
      <div className="card-content">
        <p><Building2 size={16} className="muted" /> <span>{company}</span></p>
        <p>
          <Star size={16} fill={rating > 0 ? "#eab308" : "none"} color={rating > 0 ? "#eab308" : "#64748b"} />
          <span>{rating ? `${rating} / 5.0` : 'No rating'}</span>
        </p>
        <p><Calendar size={16} className="muted" /> <span className="small muted">Added on {date}</span></p>
      </div>
    </motion.div>
  );
};

export default ProductCard;

