import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getStudents,
  addStudents,
  addSingleStudent,
  deleteStudent,
  validateStudentData,
} from '../utils/studentStore';
import * as XLSX from 'xlsx';
import CertificatePreview from '../components/CertificatePreview';
import ManualAddForm from '../components/ManualAddForm';
import './AdminDashboard.css';
const AdminDashboard = () => {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [showManualForm, setShowManualForm] = useState(false);
  const [showCert, setShowCert] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);
  const fileRef = useRef();
  useEffect(() => {
    setStudents(getStudents());
  }, []);
  // Handle Excel/CSV file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const workbook = XLSX.read(evt.target.result, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json(sheet);
        const { valid, errors } = validateStudentData(rows);
        setValidationErrors(errors);
        if (valid.length > 0) {
          const result = addStudents(valid);
          setUploadResult({
            success: result.added,
            duplicates: result.duplicates,
            failed: errors.length,
          });
          setStudents(getStudents());
        } else {
          setUploadResult({ success: 0, duplicates: 0, failed: errors.length });
        }
      } catch (err) {
        setUploadResult({ success: 0, duplicates: 0, failed: 0, error: 'Failed to parse file' });
      }
    };
    reader.readAsBinaryString(file);
    e.target.value = '';
  };
  // Handle manual add
  const handleManualAdd = (formData) => {
    addSingleStudent(formData);
    setStudents(getStudents());
    setShowManualForm(false);
  };
  // Handle delete
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    const updated = deleteStudent(id);
    setStudents(updated);
  };
  const activeCount = students.filter((s) => s.status === 'active').length;
  const revokedCount = students.filter((s) => s.status === 'revoked').length;
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <p>Welcome, {user?.name}. Manage students and certificates.</p>
      </div>
      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{students.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Certificates</div>
          <div className="stat-value">{activeCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Revoked</div>
          <div className="stat-value">{revokedCount}</div>
        </div>
      </div>
      {/* Upload Section */}
      <div className="upload-section">
        <h3>📁 Upload Student Data</h3>
        <div className="upload-zone" onClick={() => fileRef.current?.click()}>
          <div className="upload-icon">📤</div>
          <p>Click to upload Excel or CSV file</p>
          <p className="upload-hint">Required columns: Student Name, Email, Domain, Start Date, End Date</p>
          <input
            ref={fileRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileUpload}
            hidden
          />
        </div>
        {uploadResult && (
          <div className="alert alert-success" style={{ marginTop: 16 }}>
            ✅ {uploadResult.success} students added
            {uploadResult.duplicates > 0 && `, ${uploadResult.duplicates} duplicates skipped`}
            {uploadResult.failed > 0 && `, ${uploadResult.failed} rows had errors`}
            {uploadResult.error && ` — ${uploadResult.error}`}
          </div>
        )}
        {validationErrors.length > 0 && (
          <div className="validation-errors">
            <h4>⚠️ Validation Errors ({validationErrors.length})</h4>
            <ul>
              {validationErrors.map((err, i) => (
                <li key={i}>Row {err.row}: {err.field} — {err.message}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {/* Toolbar */}
      <div className="toolbar">
        <h3>Student Records</h3>
        <button className="btn btn-primary" onClick={() => setShowManualForm(true)}>
          ➕ Add Student
        </button>
      </div>
      {/* Students Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Domain</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="8">
                  <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <p>No students yet. Upload an Excel file or add manually.</p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.id}>
                  <td className="cert-id-cell">{s.certificateId}</td>
                  <td>{s.studentName}</td>
                  <td>{s.email}</td>
                  <td>{s.domain}</td>
                  <td>{s.internshipStartDate}</td>
                  <td>{s.internshipEndDate}</td>
                  <td>
                    <span className={s.status === 'active' ? 'status-active' : 'status-revoked'}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => setShowCert(s)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(s.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* Manual Add Modal */}
      {showManualForm && (
        <ManualAddForm
          onAdd={handleManualAdd}
          onClose={() => setShowManualForm(false)}
        />
      )}
      {/* Certificate Modal */}
      {showCert && (
        <div className="cert-modal-overlay" onClick={() => setShowCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <CertificatePreview student={showCert} />
            <div className="cert-modal-close">
              <button className="btn btn-secondary" onClick={() => setShowCert(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDashboard;
