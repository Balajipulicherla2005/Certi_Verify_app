import React, { useState } from 'react';
import './ManualAddForm.css';

const ManualAddForm = ({ onAdd, onClose }) => {
  const [form, setForm] = useState({
    studentName: '', email: '', domain: '',
    internshipStartDate: '', internshipEndDate: '', certificateId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.studentName || !form.email || !form.domain || !form.internshipStartDate || !form.internshipEndDate) {
      setError('All fields except Certificate ID are required.');
      return;
    }
    if (new Date(form.internshipStartDate) > new Date(form.internshipEndDate)) {
      setError('Start date must be before end date.');
      return;
    }
    setLoading(true);
    try {
      await onAdd(form);
    } catch (err) {
      setError(err.message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Student Manually</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="manual-form">
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group">
            <label>Student Name *</label>
            <input className="form-input" value={form.studentName}
              onChange={e => setForm({ ...form, studentName: e.target.value })}
              placeholder="Full name" required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="student@example.com" required />
          </div>
          <div className="form-group">
            <label>Internship Domain *</label>
            <input className="form-input" value={form.domain}
              onChange={e => setForm({ ...form, domain: e.target.value })}
              placeholder="e.g. Web Development, Data Science" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input className="form-input" type="date" value={form.internshipStartDate}
                onChange={e => setForm({ ...form, internshipStartDate: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>End Date *</label>
              <input className="form-input" type="date" value={form.internshipEndDate}
                onChange={e => setForm({ ...form, internshipEndDate: e.target.value })} required />
            </div>
          </div>
          <div className="form-group">
            <label>Certificate ID <span className="optional">(auto-generated if empty)</span></label>
            <input className="form-input" value={form.certificateId}
              onChange={e => setForm({ ...form, certificateId: e.target.value.toUpperCase() })}
              placeholder="CERT-XXXXXXXX" />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ManualAddForm;
