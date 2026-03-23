import React, { useState } from 'react';
import { EnvelopeIcon, LockClosedIcon, ArrowRightOnRectangleIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';

const Login = () => {
     const [formData, setFormData] = useState({
          email: '',
          password: ''
     });
     const [showPassword, setShowPassword] = useState(false);
     const [errors, setErrors] = useState({});
     const [isLoading, setIsLoading] = useState(false);

     const { login, error: authError, setError: clearAuthError } = useAuth();
     const navigate = useNavigate();

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData(prev => ({
               ...prev,
               [name]: value
          }));
          // Clear field-specific error when user types
          if (errors[name]) {
               setErrors(prev => ({
                    ...prev,
                    [name]: ''
               }));
          }
          // Clear auth error when user types
          if (authError) {
               clearAuthError(null);
          }
     };

     const validateForm = () => {
          const newErrors = {};

          // Email validation
          if (!formData.email) {
               newErrors.email = 'Email is required';
          } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
               newErrors.email = 'Email is invalid';
          }

          // Password validation
          if (!formData.password) {
               newErrors.password = 'Password is required';
          } else if (formData.password.length < 6) {
               newErrors.password = 'Password must be at least 6 characters';
          }

          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
     };

     const showSuccessAlert = (message) => {
          Swal.fire({
               icon: 'success',
               title: 'Success!',
               text: message,
               timer: 2000,
               showConfirmButton: false,
               position: 'center',
               background: '#fff',
               iconColor: '#5048e5',
               customClass: {
                    popup: 'rounded-xl shadow-xl',
                    title: 'text-xl font-bold text-slate-900',
                    htmlContainer: 'text-slate-600'
               }
          });
     };

     const showErrorAlert = (message) => {
          Swal.fire({
               icon: 'error',
               title: 'Login Failed',
               text: message,
               confirmButtonColor: '#5048e5',
               confirmButtonText: 'Try Again',
               background: '#fff',
               customClass: {
                    popup: 'rounded-xl shadow-xl',
                    title: 'text-xl font-bold text-slate-900',
                    htmlContainer: 'text-slate-600',
                    confirmButton: 'bg-[#5048e5] hover:bg-[#5048e5]/90 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5048e5]/50'
               }
          });
     };

     const showValidationAlert = (message) => {
          Swal.fire({
               icon: 'warning',
               title: 'Validation Error',
               text: message,
               timer: 2000,
               showConfirmButton: false,
               position: 'center',
               background: '#fff',
               customClass: {
                    popup: 'rounded-xl shadow-xl',
                    title: 'text-xl font-bold text-slate-900',
                    htmlContainer: 'text-slate-600'
               }
          });
     };

     const handleSubmit = async (e) => {
          e.preventDefault();

          if (!validateForm()) {
               showValidationAlert('Please fix the errors in the form');
               return;
          }

          setIsLoading(true);

          try {
               const result = await login(formData);

               console.log('Login result:', result); // Debug log

               if (result?.success) {
                    // Show success alert and redirect
                    showSuccessAlert('Login successful! Redirecting to dashboard...');

                    // Navigate after alert closes
                    setTimeout(() => {
                         navigate('/dashboard');
                    }, 2000);
               } else {
                    // Handle login failure
                    setIsLoading(false);

                    if (result?.details && result.details.length > 0) {
                         // Handle field-specific errors
                         const fieldErrors = {};
                         result.details.forEach(err => {
                              if (err.path) {
                                   fieldErrors[err.path] = err.msg;
                              }
                         });
                         setErrors(fieldErrors);

                         // Show first error as alert
                         showErrorAlert(result.details[0]?.msg || 'Invalid credentials');
                    } else {
                         // Show general error
                         showErrorAlert(result?.error || 'Invalid email or password');
                    }
               }
          } catch (error) {
               console.error('Login error:', error);
               setIsLoading(false);
               showErrorAlert('An unexpected error occurred. Please try again.');
          }
     };

     const togglePasswordVisibility = () => {
          setShowPassword(!showPassword);
     };

     return (
          <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#f6f6f8] to-[#e9e9f0] dark:from-[#121121] dark:to-[#1a1a2e] font-display">
               {/* Main Container */}
               <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 transform transition-all hover:scale-[1.02]">

                    {/* Header / Logo Section */}
                    <div className="pt-10 pb-6 flex flex-col items-center bg-gradient-to-b from-transparent to-[#5048e5]/5">
                         <div className="bg-[#5048e5]/10 p-4 rounded-2xl mb-4 animate-pulse">
                              <svg
                                   className="w-12 h-12 text-[#5048e5]"
                                   fill="none"
                                   viewBox="0 0 48 48"
                                   xmlns="http://www.w3.org/2000/svg"
                              >
                                   <g clipPath="url(#clip0_6_330)">
                                        <path
                                             clipRule="evenodd"
                                             d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z"
                                             fill="currentColor"
                                             fillRule="evenodd"
                                        />
                                   </g>
                                   <defs>
                                        <clipPath id="clip0_6_330">
                                             <rect fill="white" height="48" width="48" />
                                        </clipPath>
                                   </defs>
                              </svg>
                         </div>
                         <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                              ApnaChat
                         </h2>
                         <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                              Connect with the world instantly
                         </p>
                    </div>

                    {/* Form Content */}
                    <div className="px-8 pb-10 pt-3">
                         <div className="mb-6">
                              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                                   Login
                              </h1>
                              <p className="text-slate-500 dark:text-slate-400 text-sm">
                                   Welcome back to ApnaChat
                              </p>
                         </div>

                         <form onSubmit={handleSubmit} className="space-y-4">
                              {/* Email Field */}
                              <div className="flex flex-col gap-1">
                                   <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Email Address
                                   </label>
                                   <div className="relative">
                                        <EnvelopeIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type="email"
                                             name="email"
                                             value={formData.email}
                                             onChange={handleChange}
                                             className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.email
                                                  ? 'border-red-500 focus:ring-red-500'
                                                  : 'border-slate-200 dark:border-slate-700 focus:ring-[#5048e5]'
                                                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:border-transparent transition-all outline-none`}
                                             placeholder="name@example.com"
                                        />
                                   </div>
                                   {errors.email && (
                                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                                   )}
                              </div>

                              {/* Password Field */}
                              <div className="flex flex-col gap-1">
                                   <div className="flex justify-between items-center">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                             Password
                                        </label>
                                        <Link
                                             to="/forgot-password"
                                             className="text-xs font-medium text-[#5048e5] hover:underline hover:text-[#5048e5]/80 transition-all"
                                        >
                                             Forgot password?
                                        </Link>
                                   </div>
                                   <div className="relative">
                                        <LockClosedIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type={showPassword ? "text" : "password"}
                                             name="password"
                                             value={formData.password}
                                             onChange={handleChange}
                                             className={`w-full pl-10 pr-12 py-3 rounded-xl border ${errors.password
                                                  ? 'border-red-500 focus:ring-red-500'
                                                  : 'border-slate-200 dark:border-slate-700 focus:ring-[#5048e5]'
                                                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:border-transparent transition-all outline-none`}
                                             placeholder="••••••••"
                                        />
                                        <button
                                             type="button"
                                             onClick={togglePasswordVisibility}
                                             className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#5048e5] transition-colors"
                                        >
                                             {showPassword ? (
                                                  <EyeSlashIcon className="w-5 h-5" />
                                             ) : (
                                                  <EyeIcon className="w-5 h-5" />
                                             )}
                                        </button>
                                   </div>
                                   {errors.password && (
                                        <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                                   )}
                              </div>

                              {/* Login Button */}
                              <button
                                   type="submit"
                                   disabled={isLoading}
                                   className="w-full bg-[#5048e5] hover:bg-[#5048e5]/90 text-white font-bold py-3 px-4 rounded-xl mt-6 transition-all shadow-lg shadow-[#5048e5]/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                              >
                                   {isLoading ? (
                                        <>
                                             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                             <span>Logging in...</span>
                                        </>
                                   ) : (
                                        <>
                                             <span>Login</span>
                                             <ArrowRightOnRectangleIcon className="w-5 h-5" />
                                        </>
                                   )}
                              </button>
                         </form>

                         {/* Footer Links */}
                         <div className="mt-8 text-center">
                              <p className="text-slate-500 dark:text-slate-400 text-sm">
                                   Don't have an account?{' '}
                                   <Link
                                        to="/register"
                                        className="text-[#5048e5] font-bold hover:underline hover:text-[#5048e5]/80 transition-all"
                                   >
                                        Create account
                                   </Link>
                              </p>
                         </div>
                    </div>

                    {/* Language/Region Footer */}
                    <div className="bg-slate-50/80 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 px-8 py-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-400 font-bold backdrop-blur-sm">
                         <span>© 2024 APNACHAT</span>
                         <div className="flex gap-4">
                              <Link to="/privacy" className="hover:text-[#5048e5] transition-colors">
                                   Privacy
                              </Link>
                              <Link to="/terms" className="hover:text-[#5048e5] transition-colors">
                                   Terms
                              </Link>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Login;