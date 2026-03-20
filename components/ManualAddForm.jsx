
import React, { useState } from 'react';
import './ManualAddForm.css';

const ManualAddForm = ({ onAdd, onClose }) => {

  const [form, setForm] = useState({
    studentName: 'Balaji',
    email: 'balaji@gmail.com',
    domain: 'web development',
    internshipStartDate: '2025-12-29',
    internshipEndDate: '2026-03-29',
  });

  const [certificateFile, setCertificateFile] = useState(null);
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

    if (certificateFile) {

      const reader = new FileReader();

      reader.onload = function (event) {

        const studentData = {
          ...form,
          certificateFile: event.target.result
        };

        onAdd(studentData);

      };

      reader.readAsDataURL(certificateFile);

    } else {

      onAdd(form);

    }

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

          <div className="form-group">
            <label>Upload Certificate</label>
            <input
              type="file"
              className="form-input"
              onChange={(e) => setCertificateFile(e.target.files[0])}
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