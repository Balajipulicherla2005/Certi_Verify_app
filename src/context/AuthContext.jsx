import React, { createContext, useContext, useState, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('cert_verify_session');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback(async (email, password) => {
    const res = await authAPI.login(email, password);
    const { user: userData, token } = res.data;
    localStorage.setItem('cert_verify_token', token);
    localStorage.setItem('cert_verify_session', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  // Public signup always creates a 'user' account
  const signup = useCallback(async (name, email, password) => {
    const res = await authAPI.register(name, email, password);
    const { user: userData, token } = res.data;
    localStorage.setItem('cert_verify_token', token);
    localStorage.setItem('cert_verify_session', JSON.stringify(userData));
    setUser(userData);
    return userData;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('cert_verify_token');
    localStorage.removeItem('cert_verify_session');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
