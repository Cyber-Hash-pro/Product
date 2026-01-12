import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signupUser } from '../services/api';
import { UserPlus, Mail, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Email and password are required');
    
    setLoading(true);
    try {
      await signupUser({ email, password });
      navigate('/login');
    } catch (err) {
      if (!err.response) {
        setError('Server is unreachable. Please check your connection.');
      } else {
        setError(err?.response?.data?.message || 'Email might already be registered');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="form-container"
        style={{ margin: 0 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', background: '#ecfdf5', padding: '12px', borderRadius: '50%', color: '#059669', marginBottom: '1rem' }}>
            <UserPlus size={32} />
          </div>
          <h2 style={{ margin: 0 }}>Join ProductHub</h2>
          <p className="muted">Create an account to start managing your inventory</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          {error && <div className="error-msg">{error}</div>}
          
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16} /> Email Address
            </label>
            <input 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              type="email" 
              placeholder="you@company.com"
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={16} /> Create Password
            </label>
            <input 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              type="password" 
              placeholder="Min. 6 characters"
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: '1rem', justifyContent: 'center' }}>
            {loading ? 'Registering...' : <><CheckCircle2 size={18} /> Create Account</>}
          </button>

          <p style={{ textAlign: 'center', marginTop: '1.5rem' }} className="small muted">
            Already have an account? <Link to="/login" style={{ color: '#4f46e5', fontWeight: 600 }}>Sign in</Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Signup;

