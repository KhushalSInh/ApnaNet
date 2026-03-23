import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
     const context = useContext(AuthContext);
     if (!context) {
          throw new Error('useAuth must be used within an AuthProvider');
     }
     return context;
};

export const AuthProvider = ({ children }) => {
     const [user, setUser] = useState(null);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState(null);
     const navigate = useNavigate();

     const API_URL = 'http://localhost:8080/api';

     // Check if user is logged in on mount
     useEffect(() => {
          const token = localStorage.getItem('token');
          const userData = localStorage.getItem('user');

          if (token && userData) {
               setUser(JSON.parse(userData));
          }
     }, []);

     // Login function
     const login = async (credentials) => {
          try {
               setLoading(true);
               setError(null);

               console.log('Attempting login with:', credentials); // Debug log

               const response = await axios.post(`${API_URL}/auth/login`, credentials, {
                    headers: {
                         'Content-Type': 'application/json',
                    },
               });

               console.log('Login response:', response.data); // Debug log

               if (response.data.success) {
                    const { user, accessToken, refreshToken } = response.data.data;

                    // Store in localStorage
                    localStorage.setItem('token', accessToken);
                    localStorage.setItem('refreshToken', refreshToken);
                    localStorage.setItem('user', JSON.stringify(user));

                    setUser(user);

                    // Show success message
                    // alert('Login successful!');
                    // navigate('/dashboard');

                    return { success: true, data: response.data };
               }
          } catch (err) {
               console.error('Login error:', err); // Debug log

               const errorMessage = err.response?.data?.message || 'Login failed. Please check your credentials.';
               const errors = err.response?.data?.errors || [];

               setError({
                    message: errorMessage,
                    details: errors
               });

               return {
                    success: false,
                    error: errorMessage,
                    details: errors
               };
          } finally {
               setLoading(false);
          }
     };

     // Register function
     const register = async (userData) => {
          try {
               setLoading(true);
               setError(null);

               console.log('Attempting registration with:', userData); // Debug log

               const response = await axios.post(`${API_URL}/auth/register`, userData, {
                    headers: {
                         'Content-Type': 'application/json',
                    },
               });

               console.log('Registration response:', response.data); // Debug log

               if (response.data.success) {
                    // alert('Registration successful! Please login.');
                    // navigate('/login');
                    return { success: true, data: response.data };
               }
          } catch (err) {
               console.error('Registration error:', err); // Debug log

               const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';
               const errors = err.response?.data?.errors || [];

               setError({
                    message: errorMessage,
                    details: errors
               });

               return {
                    success: false,
                    error: errorMessage,
                    details: errors
               };
          } finally {
               setLoading(false);
          }
     };

     // Logout function
     const logout = async () => {
          try {
               const token = localStorage.getItem('token');
               if (token) {
                    await axios.post(`${API_URL}/auth/logout`, {}, {
                         headers: {
                              Authorization: `Bearer ${token}`
                         }
                    });
               }
          } catch (err) {
               console.error('Logout error:', err);
          } finally {
               localStorage.clear();
               setUser(null);
               navigate('/login');
          }
     };

     // Clear error
     const clearError = () => {
          setError(null);
     };

     const value = {
          user,
          loading,
          error,
          login,
          register,
          logout,
          setError: clearError
     };

     return (
          <AuthContext.Provider value={value}>
               {children}
          </AuthContext.Provider>
     );
};