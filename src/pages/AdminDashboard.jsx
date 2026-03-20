import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentsAPI, authAPI } from '../services/api';
import * as XLSX from 'xlsx';
import CertificatePreview from '../components/CertificatePreview';
import ManualAddForm from '../components/ManualAddForm';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('students');

  // ── Student state ──────────────────────────────────────────
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, revoked: 0 });
  const [search, setSearch] = useState('');
  const [showManualForm, setShowManualForm] = useState(false);
  const [showCert, setShowCert] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  // ── User management state ──────────────────────────────────
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [showCreateAdmin, setShowCreateAdmin] = useState(false);
  const [adminForm, setAdminForm] = useState({ name: '', email: '', password: '' });
  const [adminFormError, setAdminFormError] = useState('');
  const [adminFormLoading, setAdminFormLoading] = useState(false);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      // const [studRes, statsRes] = await Promise.all([
      //   studentsAPI.getAll(1, 100, search),
      //   studentsAPI.getStats(),
      // ]);
      // setStudents(studRes.data.students);
      // setStats(statsRes.data);
    const [studRes, statsRes] = await Promise.all([
      studentsAPI.getAll(),
     studentsAPI.getStats(),
      ]);

setStudents(studRes.students || []);
setStats(statsRes || { total: 0, active: 0, revoked: 0 });

    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [search]);

  const loadUsers = async () => {
    setUsersLoading(true);
    try {
      const res = await authAPI.getUsers();
      setUsers(res.data);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setUsersLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, [loadStudents]);
  useEffect(() => { if (activeTab === 'users') loadUsers(); }, [activeTab]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadLoading(true);
    setUploadResult(null);
    try {
      const res = await studentsAPI.bulkUpload(file);
      setUploadResult(res);
      loadStudents();
    } catch (err) {
      setUploadResult({ error: err.message || 'Upload failed' });
    } finally {
      setUploadLoading(false);
      e.target.value = '';
    }
  };

  const handleManualAdd = async (formData) => {
    await studentsAPI.create(formData);
    setShowManualForm(false);
    loadStudents();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student record?')) return;
    try {
      await studentsAPI.delete(id);
      loadStudents();
    } catch (err) {
      alert(err.message || 'Delete failed');
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'revoked' : 'active';
    if (!window.confirm(`Mark this certificate as ${newStatus}?`)) return;
    try {
      await studentsAPI.update(id, { status: newStatus });
      loadStudents();
    } catch (err) {
      alert(err.message || 'Update failed');
    }
  };

  const handleToggleUserStatus = async (userId, currentActive) => {
    try {
      await authAPI.updateUserStatus(userId, !currentActive);
      loadUsers();
    } catch (err) {
      alert(err.message || 'Failed to update user');
    }
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setAdminFormError('');
    if (adminForm.password.length < 6) { setAdminFormError('Password must be at least 6 characters'); return; }
    setAdminFormLoading(true);
    try {
      await authAPI.createAdmin(adminForm.name, adminForm.email, adminForm.password);
      setShowCreateAdmin(false);
      setAdminForm({ name: '', email: '', password: '' });
      loadUsers();
    } catch (err) {
      setAdminFormError(err.message || 'Failed to create admin');
    } finally {
      setAdminFormLoading(false);
    }
  };

  const downloadTemplate = () => {
    const ws = XLSX.utils.aoa_to_sheet([
      ['Student Name', 'Email', 'Domain', 'Start Date', 'End Date', 'Certificate ID'],
      ['John Doe', 'john@example.com', 'Web Development', '2024-01-01', '2024-03-31', ''],
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, 'students_template.xlsx');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Welcome, <strong>{user?.name}</strong>. Manage students, certificates, and users.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card stat-active">
          <div className="stat-label">Active Certificates</div>
          <div className="stat-value">{stats.active}</div>
        </div>
        <div className="stat-card stat-revoked">
          <div className="stat-label">Revoked</div>
          <div className="stat-value">{stats.revoked}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}>
          📋 Students & Certificates
        </button>
        <button className={`tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
          👥 User Management
        </button>
      </div>

      {/* ── Students Tab ── */}
      {activeTab === 'students' && (
        <>
          {/* Upload Section */}
          <div className="upload-section">
            <div className="section-header">
              <h3>📁 Upload Student Data</h3>
              <button className="btn btn-outline-secondary btn-sm" onClick={downloadTemplate}>
                ⬇️ Download Template
              </button>
            </div>
            <div className="upload-zone" onClick={() => !uploadLoading && fileRef.current?.click()}>
              <div className="upload-icon">{uploadLoading ? '⏳' : '📤'}</div>
              <p>{uploadLoading ? 'Uploading...' : 'Click to upload Excel or CSV file'}</p>
              <p className="upload-hint">Columns: Student Name, Email, Domain, Start Date, End Date</p>
              <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleFileUpload} hidden />
            </div>

            {uploadResult && !uploadResult.error && (
              <div className="alert alert-success" style={{ marginTop: 12 }}>
                ✅ {uploadResult.added} students added
                {uploadResult.duplicates > 0 && `, ${uploadResult.duplicates} duplicates skipped`}
                {uploadResult.invalidRows > 0 && `, ${uploadResult.invalidRows} invalid rows`}
              </div>
            )}
            {uploadResult?.error && (
              <div className="alert alert-error" style={{ marginTop: 12 }}>❌ {uploadResult.error}</div>
            )}
            {uploadResult?.validationErrors?.length > 0 && (
              <div className="validation-errors">
                <h4>⚠️ Row Errors ({uploadResult.validationErrors.length})</h4>
                <ul>
                  {uploadResult.validationErrors.slice(0, 5).map((e, i) => (
                    <li key={i}>Row {e.row}: {e.errors?.join(', ')}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-bar">
              <input className="form-input" placeholder="🔍 Search by name, email, cert ID..."
                value={search} onChange={e => setSearch(e.target.value)} style={{ width: 300 }} />
            </div>
            <button className="btn btn-primary" onClick={() => setShowManualForm(true)}>
              ➕ Add Student
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {/* Students Table */}
          <div className="table-wrapper">
            {loading ? (
              <div className="loading-state">⏳ Loading...</div>
            ) : (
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
                  ) : students.map((s) => (
                    <tr key={s.id}>
                   <td className="cert-id-cell">{s.certificateId}</td>
                   <td>{s.studentName}</td>
                   <td>{s.email}</td>
                   <td>{s.domain}</td>
                   <td>{s.internshipStartDate}</td>
                   <td>{s.internshipEndDate}</td>
                   <td>
                    <span className={`status-badge ${s.status}`}>{s.status}</span>
                    </td>
                      <td>
                     <div className="action-btns">

                    <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowCert(s)}
                    >
                     View Cert
                  </button>

                    <button
        className={`btn btn-sm ${
          s.status === "active" ? "btn-warning" : "btn-success"
               }`}
                onClick={() => handleToggleStatus(s.id, s.status)}
                >
                {s.status === "active" ? "Revoke" : "Activate"}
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
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {/* ── Users Tab ── */}
      {activeTab === 'users' && (
        <div className="users-section">
          <div className="section-header">
            <h3>👥 User Accounts</h3>
            <button className="btn btn-primary" onClick={() => setShowCreateAdmin(true)}>
              ➕ Create Admin Account
            </button>
          </div>

          {/* Create Admin Modal */}
          {showCreateAdmin && (
            <div className="modal-overlay" onClick={() => setShowCreateAdmin(false)}>
              <div className="modal-box" onClick={e => e.stopPropagation()}>
                <h3>Create Admin Account</h3>
                <form onSubmit={handleCreateAdmin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {adminFormError && <div className="alert alert-error">{adminFormError}</div>}
                  <div className="form-group">
                    <label>Full Name</label>
                    <input className="form-input" required value={adminForm.name}
                      onChange={e => setAdminForm({ ...adminForm, name: e.target.value })}
                      placeholder="Admin's full name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input className="form-input" type="email" required value={adminForm.email}
                      onChange={e => setAdminForm({ ...adminForm, email: e.target.value })}
                      placeholder="admin@example.com" />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input className="form-input" type="password" required value={adminForm.password}
                      onChange={e => setAdminForm({ ...adminForm, password: e.target.value })}
                      placeholder="At least 6 characters" />
                  </div>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowCreateAdmin(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={adminFormLoading}>
                      {adminFormLoading ? 'Creating…' : 'Create Admin'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="table-wrapper">
            {usersLoading ? (
              <div className="loading-state">⏳ Loading users...</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr><td colSpan="6"><div className="empty-state"><p>No users found.</p></div></td></tr>
                  ) : users.map(u => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className={`role-badge ${u.role}`}>{u.role}</span></td>
                      <td><span className={`status-badge ${u.is_active ? 'active' : 'revoked'}`}>{u.is_active ? 'Active' : 'Inactive'}</span></td>
                      <td>{new Date(u.created_at).toLocaleDateString()}</td>
                      <td>
                        {u.id !== user?.id ? (
                          <button
                            className={`btn btn-sm ${u.is_active ? 'btn-warning' : 'btn-success'}`}
                            onClick={() => handleToggleUserStatus(u.id, u.is_active)}
                          >
                            {u.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                        ) : (
                          <span className="text-muted" style={{ fontSize: 12 }}>(you)</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      {showManualForm && (
        <ManualAddForm onAdd={handleManualAdd} onClose={() => setShowManualForm(false)} />
      )}
      {showCert && (
        <div className="cert-modal-overlay" onClick={() => setShowCert(null)}>
          <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
            <CertificatePreview student={showCert} />
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <button className="btn btn-secondary" onClick={() => setShowCert(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;









