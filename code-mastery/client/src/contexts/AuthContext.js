import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';
import jwtDecode from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Set auth token in local storage
  const setAuthToken = (token) => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  };

  // Load user from token
  const loadUser = async () => {
    try {
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      
      const decoded = jwtDecode(token);
      const response = await api.get('/api/auth/me');
      
      setUser(response.data);
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading user', error);
      setUser(null);
      setToken(null);
      setIsLoading(false);
    }
  };

  // Handle Google OAuth callback
  const handleGoogleCallback = async (token) => {
    try {
      // Store the token
      setToken(token);
      setAuthToken(token);
      
      // Decode token to get user info
      const decoded = jwtDecode(token);
      
      // Fetch user details from the backend
      const response = await api.get('/api/auth/me');
      
      setUser(response.data);
      setIsAuthenticated(true);
      setIsLoading(false);
      
      // Redirect to dashboard
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from);
      
      return { success: true };
    } catch (error) {
      console.error('Error during Google callback:', error);
      setError('Failed to authenticate with Google. Please try again.');
      setIsLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      // Clear local state and token
      setToken(null);
      setAuthToken(null);
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
    }
  };

  // Check if token is expired
  const isTokenExpired = () => {
    if (!user?.exp) return true;
    return Date.now() >= user.exp * 1000;
  };

  // Check if user is authenticated
  const checkAuthenticated = () => {
    return !!user && !isTokenExpired();
  };

  // Load user on mount and when token changes
  useEffect(() => {
    loadUser();
  }, [token]);

  // Auto-logout when token expires
  useEffect(() => {
    if (!user?.exp) return;

    const expirationTime = user.exp * 1000 - Date.now();
    
    if (expirationTime <= 0) {
      logout();
      return;
    }

    const timer = setTimeout(() => {
      logout();
    }, expirationTime);

    return () => clearTimeout(timer);
  }, [user?.exp]);

  // Start Google OAuth flow
  const loginWithGoogle = () => {
    // Redirect to backend's Google OAuth URL
    window.location.href = '/api/auth/google';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: isAuthenticated(),
        loginWithGoogle,
        handleGoogleCallback,
        logout,
        loadUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
