import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CertificatePreview from '../components/CertificatePreview';
import './Home.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

const features = [
  { icon: '👤', title: 'User Roles & Authentication', desc: 'Admin and Student roles with secure JWT-based authentication and session management.' },
  { icon: '📊', title: 'Data Management', desc: 'Admins upload bulk student data via Excel. All data securely stored in MySQL database.' },
  { icon: '📜', title: 'Certificate Generation', desc: 'Auto-generate professional certificates with unique IDs and all student details pre-filled.' },
  { icon: '🔍', title: 'Certificate Search & Retrieval', desc: 'Search certificates by unique Certificate ID. Verify details before downloading.' },
  { icon: '📥', title: 'Certificate Download', desc: 'Download certificates in printable PDF format after viewing them.' },
  { icon: '🔒', title: 'Security & Data Integrity', desc: 'Encrypted passwords, JWT access controls, and validation checks during data import.' },
];

const Home = () => {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setLoading(true);
    setResult(null);
    setNotFound(false);
    try {
      const res = await fetch(`${API_BASE}/students/verify/${encodeURIComponent(certId.trim().toUpperCase())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Not found');
      setResult(data.data);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const clearResult = () => { setResult(null); setNotFound(false); setCertId(''); };

  return (
    <div>
      {/* Hero */}
      <div className="home-hero">
        <h1>Certificate Verification System</h1>
        <p>Securely issue, manage, and verify internship certificates with ease.</p>
        <div className="hero-buttons">
          <Link to="/signup" className="btn btn-primary">Get Started</Link>
          <Link to="/login" className="btn btn-outline">Sign In</Link>
        </div>
      </div>

      {/* Public Certificate Verification */}
      <div className="verify-section">
        <div className="verify-card">
          <h2>🔍 Verify a Certificate</h2>
          <p>Enter a Certificate ID below to instantly verify and download it — no login required.</p>
          <form className="verify-form" onSubmit={handleSearch}>
            <input
              className="form-input verify-input"
              value={certId}
              onChange={e => setCertId(e.target.value.toUpperCase())}
              placeholder="e.g. CERT-1EORHY6G"
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary" disabled={loading || !certId.trim()}>
              {loading ? 'Searching…' : 'Verify'}
            </button>
          </form>

          {notFound && (
            <div className="verify-result verify-not-found">
              <span>❌</span>
              <div>
                <strong>Certificate Not Found</strong>
                <p>No certificate matches "<em>{certId}</em>". Please check the ID and try again.</p>
              </div>
              <button className="btn btn-outline btn-sm" onClick={clearResult}>Clear</button>
            </div>
          )}
        </div>

        {result && (
          <div className="verify-cert-wrapper">
            <div className={`verify-result ${result.status === 'active' ? 'verify-found' : 'verify-revoked'}`}>
              <span>{result.status === 'active' ? '✅' : '⚠️'}</span>
              <div>
                <strong>{result.status === 'active' ? 'Certificate Verified!' : 'Certificate Revoked'}</strong>
                <p>
                  Belongs to <strong>{result.student_name}</strong> — Status:{' '}
                  <span className={`status-badge ${result.status}`}>{result.status}</span>
                </p>
              </div>
              <button className="btn btn-outline btn-sm" onClick={clearResult}>Clear</button>
            </div>
            <CertificatePreview student={result} />
          </div>
        )}
      </div>

      {/* Features */}
      <div className="features-section">
        <h2 className="features-title">Features</h2>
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
