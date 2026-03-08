import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { findStudentByCertificateId } from '../utils/studentStore';
import CertificatePreview from '../components/CertificatePreview';
import './UserDashboard.css';
const UserDashboard = () => {
  const { user } = useAuth();
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;
    setSearched(true);
    const found = findStudentByCertificateId(searchId.trim());
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };
  return (
    <div className="user-dashboard">
      <div className="user-dashboard-header">
        <h2>🔍 Verify Your Certificate</h2>
        <p>Welcome, {user?.name}. Enter your Certificate ID to search and download.</p>
      </div>
      <div className="search-card">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            className="form-input"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Certificate ID (e.g. CERT-XXXXXXXX)"
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>
      {searched && notFound && (
        <div className="result-card result-error">
          <span className="result-icon">❌</span>
          <div className="result-text">
            <h4>Certificate Not Found</h4>
            <p>No certificate found with ID "{searchId}". Please check and try again.</p>
          </div>
        </div>
      )}
      {result && (
        <>
          <div className="result-card result-success">
            <span className="result-icon">✅</span>
            <div className="result-text">
              <h4>Certificate Verified!</h4>
              <p>This certificate belongs to <strong>{result.studentName}</strong> and is {result.status}.</p>
            </div>
          </div>
          <CertificatePreview student={result} />
        </>
      )}
    </div>
  );
};
export default UserDashboard;