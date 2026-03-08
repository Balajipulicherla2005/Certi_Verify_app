import React, { useState } from 'react';
import './ManualAddForm.css';
const ManualAddForm = ({ onAdd, onClose }) => {
  const [form, setForm] = useState({
    studentName: '',
    email: '',
    domain: '',
    internshipStartDate: '',
    internshipEndDate: '',
  });
  const [error, setError] = useState('');
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.studentName || !form.email || !form.domain || !form.internshipStartDate || !form.internshipEndDate) {
      setError('All fields are required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Invalid email format');
      return;
    }
    if (new Date(form.internshipStartDate) > new Date(form.internshipEndDate)) {
      setError('Start date must be before end date');
      return;
    }
    onAdd(form);
  };
  return (
    <div className="manual-form-overlay" onClick={onClose}>
      <div className="manual-form-card" onClick={(e) => e.stopPropagation()}>
        <h3>➕ Add Student Manually</h3>
        {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Name</label>
            <input
              className="form-input"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              className="form-input"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Internship Domain</label>
            <input
              className="form-input"
              name="domain"
              value={form.domain}
              onChange={handleChange}
              placeholder="Web Development"
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                className="form-input"
                type="date"
                name="internshipStartDate"
                value={form.internshipStartDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                className="form-input"
                type="date"
                name="internshipEndDate"
                value={form.internshipEndDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="manual-form-actions">
            <button type="submit" className="btn btn-primary">Add Student</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default ManualAddForm;
