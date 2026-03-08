import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentsAPI } from '../services/api';
import CertificatePreview from '../components/CertificatePreview';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    setLoading(true);
    setResult(null);
    setNotFound(false);
    try {
      const res = await studentsAPI.verify(searchId.trim());
      setResult(res.data);
    } catch (err) {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-dashboard">
      <div className="user-dashboard-header">
        <h2>🔍 Verify Your Certificate</h2>
        <p>Welcome, <strong>{user?.name}</strong>. Enter your Certificate ID to search and download.</p>
      </div>

      <div className="search-card">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="form-input"
            value={searchId}
            onChange={e => setSearchId(e.target.value.toUpperCase())}
            placeholder="Enter Certificate ID (e.g. CERT-XXXXXXXX)"
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      {notFound && (
        <div className="result-card result-error">
          <span className="result-icon">❌</span>
          <div className="result-text">
            <h4>Certificate Not Found</h4>
            <p>No certificate found with ID "<strong>{searchId}</strong>". Please check and try again.</p>
          </div>
        </div>
      )}

      {result && (
        <>
          <div className={`result-card ${result.status === 'active' ? 'result-success' : 'result-warning'}`}>
            <span className="result-icon">{result.status === 'active' ? '✅' : '⚠️'}</span>
            <div className="result-text">
              <h4>{result.status === 'active' ? 'Certificate Verified!' : 'Certificate Revoked'}</h4>
              <p>This certificate belongs to <strong>{result.student_name}</strong> — Status: <strong>{result.status}</strong></p>
            </div>
          </div>
          <CertificatePreview student={result} />
        </>
      )}
    </div>
  );
};

export default UserDashboard;
