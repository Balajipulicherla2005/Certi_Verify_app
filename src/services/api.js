const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

const getHeaders = (withAuth = true) => {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    const token = localStorage.getItem('cert_verify_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

// ── AUTH ──────────────────────────────────────────────────────
export const authAPI = {
  // Public signup — always creates 'user' role
  register: async (name, email, password) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
  },

  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, { headers: getHeaders() });
    return handleResponse(res);
  },

  getUsers: async () => {
    const res = await fetch(`${API_BASE}/auth/users`, { headers: getHeaders() });
    return handleResponse(res);
  },

  // Admin creates another admin account
  createAdmin: async (name, email, password) => {
    const res = await fetch(`${API_BASE}/auth/admin/create`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
  },

  // Toggle user active status
  updateUserStatus: async (userId, isActive) => {
    const res = await fetch(`${API_BASE}/auth/users/${userId}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ isActive }),
    });
    return handleResponse(res);
  },
};

// ── STUDENTS ──────────────────────────────────────────────────
export const studentsAPI = {
  getAll: async (page = 1, limit = 50, search = '') => {
    const params = new URLSearchParams({ page, limit, search });
    const res = await fetch(`${API_BASE}/students?${params}`, { headers: getHeaders() });
    return handleResponse(res);
  },

  getStats: async () => {
    const res = await fetch(`${API_BASE}/students/stats`, { headers: getHeaders() });
    return handleResponse(res);
  },

  // Public — no auth required
  verify: async (certId) => {
    const res = await fetch(`${API_BASE}/students/verify/${encodeURIComponent(certId)}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    return handleResponse(res);
  },

  create: async (data) => {
    const res = await fetch(`${API_BASE}/students`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  bulkUpload: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('cert_verify_token');
    const res = await fetch(`${API_BASE}/students/bulk`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    return handleResponse(res);
  },

  update: async (id, data) => {
    const res = await fetch(`${API_BASE}/students/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${API_BASE}/students/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },
};
