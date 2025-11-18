// src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { register, login as loginAPI, logout as logoutAPI, getUser } from '../api/Auth'; // Import your API functions
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (token) {
        const response = await getUser();
        setUser(response.data);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
  try {
    const response = await register(userData);
    const { user: userDataFromResponse } = response.data;
    
    // No localStorage needed - token is handled securely via HttpOnly cookies
    setUser(userDataFromResponse); // Just set the user in state
    
    return { success: true, data: userDataFromResponse };
  } catch (error) {
    console.log('Full error object:', error);
    console.log('Error response:', error.response);
    console.log('Error data:', error.response?.data);
    console.log('Error status:', error.response?.status);
    
    let errorMessage = 'Registration failed';
    
    if (error.response) {
      const { data, status } = error.response;
      
      if (data && typeof data === 'object') {
        if (data.message) {
          errorMessage = data.message;
        } else if (data.errors) {
          const errorMessages = Object.values(data.errors).flat();
          errorMessage = errorMessages.join(', ');
        } else {
          errorMessage = JSON.stringify(data);
        }
      } else if (data) {
        errorMessage = String(data);
      }
      
      errorMessage = `Status ${status}: ${errorMessage}`;
    } else if (error.request) {
      errorMessage = 'No response from server. Please check your connection.';
    } else {
      errorMessage = error.message || 'Unknown error occurred';
    }
    
    throw new Error(errorMessage);
  }
};

const login = async (credentials) => {
  try {
    const response = await loginAPI(credentials);
    
    // Log the exact response structure
    console.log('🔍 FULL API RESPONSE:', response);
    console.log('📊 Response data structure:', response.data);
    console.log('🗂️ Data keys:', Object.keys(response.data));
    
    // Try to extract user data from different possible structures
    let userData = null;
    
    if (response.data.data && response.data.data.user) {
      userData = response.data.data.user;
    } else if (response.data.user) {
      userData = response.data.user;
    } else if (response.data.data) {
      userData = response.data.data;
    }
    
    console.log('👤 Extracted user data:', userData);
    
    setUser(userData);
    
    toast.success('Welcome back!');
    return { success: true, data: userData };
  } catch (error) {
    console.error('Login error:', error);
    const message = error.response?.data?.message || 'Login failed';
    toast.error(message);
    return { success: false, error: message };
  }
};

  const logout = async () => {
    try {
      await logoutAPI(); // Use the imported logout function
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      setUser(null);
      toast.success('Logged out successfully');
    }
  };

  const value = {
    user,
    login,
    signup, // Make sure this is included
    logout,
    loading,
    isPatient: user?.roles?.some(role => role.name === 'patient'),
    isClinician: user?.roles?.some(role => ['clinician', 'admin'].includes(role.name)),
    isAdmin: user?.roles?.some(role => role.name === 'admin'),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;