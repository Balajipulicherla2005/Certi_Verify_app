import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
const features = [
  { icon: '👤', title: 'Role-Based Access', desc: 'Admin and Student roles with separate dashboards and permissions.' },
  { icon: '📊', title: 'Bulk Upload', desc: 'Upload student data via Excel/CSV files with automatic validation.' },
  { icon: '📜', title: 'Certificate Generation', desc: 'Auto-generate professional certificates with unique IDs.' },
  { icon: '🔍', title: 'Search & Verify', desc: 'Search certificates by ID and verify authenticity instantly.' },
  { icon: '📥', title: 'Download PDF', desc: 'Download certificates as high-quality PDF documents.' },
  { icon: '🔒', title: 'Data Validation', desc: 'Comprehensive input validation and duplicate prevention.' },
];
const Home = () => {
  return (
    <div>
      <div className="home-hero">
        <h1>Certificate Verification System</h1>
        <p>Securely issue, manage, and verify internship certificates with ease.</p>
        <div className="hero-buttons">
          <Link to="/signup" className="btn btn-primary">Get Started</Link>
          <Link to="/login" className="btn btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
            Sign In
          </Link>
        </div>
      </div>
      <div className="features-section">
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Home;
