import React, { createContext, useState, useEffect } from 'react';
import { getMe, loginAdmin, logoutAdmin } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmin = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const adminData = await getMe();
          setAdmin(adminData);
        } catch (error) {
          console.error("Auth check failed:", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    fetchAdmin();
  }, []);

  const login = async (credentials) => {
    const data = await loginAdmin(credentials);
    setAdmin(data);
    return data;
  };

  const logout = () => {
    logoutAdmin();
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
