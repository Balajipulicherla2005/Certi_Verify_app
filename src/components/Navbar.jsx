import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">🏆</span> CertVerify
      </Link>
      <div className="navbar-right">
        {isAuthenticated ? (
          <>
            <span className="navbar-user">
              <span className={`role-badge ${user.role}`}>{user.role}</span>
              {user.name}
            </span>
            <Link
              to={user.role === 'admin' ? '/admin' : '/student'}
              className="btn btn-secondary btn-sm"
            >
              Dashboard
            </Link>
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
            <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
