import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { LogIn, Mail, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) return setError('Email and password required');
    
    setLoading(true);
    try {
      const res = await loginUser({ email, password });
      const token = res?.data?.token;
      if (token) {
        onLogin(token);
        navigate('/');
      }
    } catch (err) {
      if (!err.response) {
        setError('Server is unreachable. Please try again later.');
      } else {
        setError(err?.response?.data?.message || 'Invalid credentials');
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
          <div style={{ display: 'inline-flex', background: '#eef2ff', padding: '12px', borderRadius: '50%', color: '#4f46e5', marginBottom: '1rem' }}>
            <ShieldCheck size={32} />
          </div>
          <h2 style={{ margin: 0 }}>Welcome Back</h2>
          <p className="muted">Enter your credentials to access your dashboard</p>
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
              placeholder="admin@example.com"
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={16} /> Password
            </label>
            <input 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              type="password" 
              placeholder="••••••••"
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: '1rem', justifyContent: 'center' }}>
            {loading ? 'Authenticating...' : <><LogIn size={18} /> Sign In</>}
          </button>

          <p style={{ textAlign: 'center', marginTop: '1.5rem' }} className="small muted">
            Don't have an account? <Link to="/signup" style={{ color: '#4f46e5', fontWeight: 600 }}>Create account</Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;

