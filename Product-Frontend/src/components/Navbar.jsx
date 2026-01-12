import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, PlusCircle, LogOut, LogIn, UserPlus } from 'lucide-react';

const Navbar = ({ token, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">
          <LayoutGrid size={24} />
          <span>ProductHub</span>
        </Link>
      </div>
      <div className="nav-right">
        {token ? (
          <>
            <Link to="/add" className="btn btn-primary">
              <PlusCircle size={18} />
              <span>Add Product</span>
            </Link>
            <button className="btn btn-ghost" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">
              <LogIn size={18} />
              <span>Login</span>
            </Link>
            <Link to="/signup" className="btn btn-primary">
              <UserPlus size={18} />
              <span>Signup</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

