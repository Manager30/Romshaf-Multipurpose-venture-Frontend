import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('token');
        const storedAdmin = localStorage.getItem('admin');
        
        if (storedToken) {
          setToken(storedToken);
          
          if (storedAdmin && storedAdmin !== 'undefined') {
            setAdmin(JSON.parse(storedAdmin));
          } else {
            const res = await authAPI.getCurrentUser();
            setUser(res.data.user);
          }
        }
      } catch (error) {
        console.error("Auth initialization failed:", error);
        if (error.response?.status === 401) {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };
    
    initializeAuth();
  }, []);

  const userSignup = async (email, password, fullName, phone) => {
    const response = await authAPI.userSignup(email, password, fullName, phone);
    const { token: newToken, user: newUser } = response.data;
    saveAuthData(newToken, newUser, null);
    return response.data;
  };

  const userLogin = async (email, password) => {
    const response = await authAPI.userLogin(email, password);
    const { token: newToken, user: newUser } = response.data;
    saveAuthData(newToken, newUser, null);
    return response.data;
  };

  const adminSignup = async (email, password, fullName, passkey) => {
    const response = await authAPI.adminSignup(email, password, fullName, passkey);
    const { token: newToken, admin: newAdmin } = response.data;
    saveAuthData(newToken, null, newAdmin);
    return response.data;
  };

  const adminLogin = async (email, password) => {
    const response = await authAPI.adminLogin(email, password);
    const { token: newToken, admin: newAdmin } = response.data;
    saveAuthData(newToken, null, newAdmin);
    return response.data;
  };

  const saveAuthData = (newToken, newUser, newAdmin) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    
    if (newAdmin) {
      localStorage.setItem('admin', JSON.stringify(newAdmin));
      setAdmin(newAdmin);
      setUser(null);
    } else {
      setUser(newUser);
      setAdmin(null);
      localStorage.removeItem('admin');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    setToken(null);
    setUser(null);
    setAdmin(null);
    window.location.href = '/login'; 
  };

  return (
    <AuthContext.Provider value={{
      user,
      admin,
      loading,
      isAuthenticated: !!token,
      isAdmin: !!admin,
      userSignup,
      userLogin,
      adminSignup,
      adminLogin,
      logout
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};