
import React, { createContext, useContext, useState } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("cert_verify_session");
    return stored ? JSON.parse(stored) : null;
  });

  // LOGIN
  const login = async (email, password) => {

    const res = await authAPI.login(email, password);

    const { user: userData, token } = res;

    localStorage.setItem("cert_verify_token", token);
    localStorage.setItem("cert_verify_session", JSON.stringify(userData));

    setUser(userData);

    return userData;
  };

  // SIGNUP
  const signup = async (name, email, password) => {

    await authAPI.register(name, email, password);

    // signup only creates account
    // user must login after signup

    return true;
  };

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("cert_verify_token");
    localStorage.removeItem("cert_verify_session");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;

