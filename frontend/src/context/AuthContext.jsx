import { createContext, useState, useContext, useEffect } from 'react';
import axios from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, verify token and fetch user details here
    if (token) {
      setIsAuthenticated(true);
      setUser({ role: 'admin' }); // Mocking user for now
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  const login = async (credentials) => {
    try {
      // Mocking login for frontend demo
      const mockToken = "mock_jwt_token_123";
      localStorage.setItem('token', mockToken);
      setToken(mockToken);
      setIsAuthenticated(true);
      setUser({ role: 'student', ...credentials });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setIsAuthenticated(false);
    setUser(null);
  };

  const register = async (data) => {
    try {
      // Mock register
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const isStudent = user?.role === 'student';
  const isSchoolAdmin = user?.role === 'school_admin';
  const isSuperAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user, token, isAuthenticated, loading,
      login, logout, register,
      isStudent, isSchoolAdmin, isSuperAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
