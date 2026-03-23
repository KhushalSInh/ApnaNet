import React, { useState } from 'react';
import {
     EnvelopeIcon,
     LockClosedIcon,
     UserIcon,
     PhoneIcon,
     ArrowRightOnRectangleIcon,
     EyeIcon,
     EyeSlashIcon,
     CheckCircleIcon,
     XCircleIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolid } from '@heroicons/react/24/solid';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';

const Register = () => {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
     });
     const [showPassword, setShowPassword] = useState(false);
     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
     const [errors, setErrors] = useState({});
     const [passwordStrength, setPasswordStrength] = useState({
          score: 0,
          hasMinLength: false,
          hasNumber: false,
          hasUpperCase: false,
          hasLowerCase: false,
          hasSpecialChar: false
     });
     const [isLoading, setIsLoading] = useState(false);

     const { register, error: authError, setError: clearAuthError } = useAuth();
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

          // Check password strength
          if (name === 'password') {
               checkPasswordStrength(value);
          }
     };

     const checkPasswordStrength = (password) => {
          const strength = {
               hasMinLength: password.length >= 6,
               hasNumber: /\d/.test(password),
               hasUpperCase: /[A-Z]/.test(password),
               hasLowerCase: /[a-z]/.test(password),
               hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
          };

          const score = Object.values(strength).filter(Boolean).length;

          setPasswordStrength({
               ...strength,
               score
          });
     };

     const getPasswordStrengthText = () => {
          const { score } = passwordStrength;
          if (score === 0) return { text: 'Very Weak', color: 'text-red-500' };
          if (score <= 2) return { text: 'Weak', color: 'text-orange-500' };
          if (score <= 3) return { text: 'Medium', color: 'text-yellow-500' };
          if (score <= 4) return { text: 'Strong', color: 'text-green-500' };
          return { text: 'Very Strong', color: 'text-green-600' };
     };

     const getPasswordStrengthWidth = () => {
          const { score } = passwordStrength;
          return `${(score / 5) * 100}%`;
     };

     const validateForm = () => {
          const newErrors = {};

          // Name validation
          if (!formData.name) {
               newErrors.name = 'Full name is required';
          } else if (formData.name.length < 2) {
               newErrors.name = 'Name must be at least 2 characters';
          }

          // Email validation
          if (!formData.email) {
               newErrors.email = 'Email is required';
          } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
               newErrors.email = 'Email is invalid';
          }

          // Phone validation (optional)
          if (formData.phone && !/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
               newErrors.phone = 'Please enter a valid 10-digit phone number';
          }

          // Password validation
          if (!formData.password) {
               newErrors.password = 'Password is required';
          } else {
               if (formData.password.length < 6) {
                    newErrors.password = 'Password must be at least 6 characters';
               }
               if (!/\d/.test(formData.password)) {
                    newErrors.password = 'Password must contain at least one number';
               }
          }

          // Confirm password validation
          if (!formData.confirmPassword) {
               newErrors.confirmPassword = 'Please confirm your password';
          } else if (formData.password !== formData.confirmPassword) {
               newErrors.confirmPassword = 'Passwords do not match';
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
               title: 'Registration Failed',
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

     const showWarningAlert = (message) => {
          Swal.fire({
               icon: 'warning',
               title: 'Warning',
               text: message,
               timer: 3000,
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

          // Remove confirmPassword before sending to API
          const { confirmPassword, ...registrationData } = formData;

          try {
               const result = await register(registrationData);

               console.log('Registration result:', result); // Debug log

               if (result?.success) {
                    showSuccessAlert('Registration successful! Redirecting to login...');

                    setTimeout(() => {
                         navigate('/login');
                    }, 2000);
               } else {
                    setIsLoading(false);

                    // Handle validation errors from server
                    if (result?.details && result.details.length > 0) {
                         const fieldErrors = {};
                         result.details.forEach(err => {
                              if (err.path) {
                                   fieldErrors[err.path] = err.msg;
                              }
                         });
                         setErrors(fieldErrors);

                         // Show first error as alert
                         showErrorAlert(result.details[0]?.msg || 'Registration failed');
                    } else {
                         showErrorAlert(result?.error || 'Registration failed. Please try again.');
                    }
               }
          } catch (error) {
               console.error('Registration error:', error);
               setIsLoading(false);
               showErrorAlert('An unexpected error occurred. Please try again.');
          }
     };

     const togglePasswordVisibility = () => {
          setShowPassword(!showPassword);
     };

     const toggleConfirmPasswordVisibility = () => {
          setShowConfirmPassword(!showConfirmPassword);
     };

     const strengthInfo = getPasswordStrengthText();

     // Show password strength warning if weak
     const showStrengthWarning = () => {
          if (formData.password && passwordStrength.score <= 2) {
               showWarningAlert('Your password is weak. Consider making it stronger for better security.');
          }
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
                                   Create Account
                              </h1>
                              <p className="text-slate-500 dark:text-slate-400 text-sm">
                                   Join ApnaChat today
                              </p>
                         </div>

                         <form onSubmit={handleSubmit} className="space-y-4">
                              {/* Full Name Field */}
                              <div className="flex flex-col gap-1">
                                   <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Full Name
                                   </label>
                                   <div className="relative">
                                        <UserIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type="text"
                                             name="name"
                                             value={formData.name}
                                             onChange={handleChange}
                                             className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.name
                                                  ? 'border-red-500 focus:ring-red-500'
                                                  : 'border-slate-200 dark:border-slate-700 focus:ring-[#5048e5]'
                                                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:border-transparent transition-all outline-none`}
                                             placeholder="John Doe"
                                        />
                                   </div>
                                   {errors.name && (
                                        <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                                   )}
                              </div>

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

                              {/* Phone Field */}
                              <div className="flex flex-col gap-1">
                                   <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Phone Number (Optional)
                                   </label>
                                   <div className="relative">
                                        <PhoneIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type="tel"
                                             name="phone"
                                             value={formData.phone}
                                             onChange={handleChange}
                                             className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.phone
                                                  ? 'border-red-500 focus:ring-red-500'
                                                  : 'border-slate-200 dark:border-slate-700 focus:ring-[#5048e5]'
                                                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:border-transparent transition-all outline-none`}
                                             placeholder="+1 234 567 8900"
                                        />
                                   </div>
                                   {errors.phone && (
                                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                                   )}
                              </div>

                              {/* Password Field */}
                              <div className="flex flex-col gap-1">
                                   <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Password
                                   </label>
                                   <div className="relative">
                                        <LockClosedIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type={showPassword ? "text" : "password"}
                                             name="password"
                                             value={formData.password}
                                             onChange={handleChange}
                                             onBlur={showStrengthWarning}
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

                                   {/* Password Strength Indicator */}
                                   {formData.password && (
                                        <div className="mt-2 space-y-2">
                                             <div className="flex items-center justify-between">
                                                  <div className="flex-1 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                       <div
                                                            className={`h-full transition-all duration-300 ${passwordStrength.score <= 2 ? 'bg-red-500' :
                                                                 passwordStrength.score <= 3 ? 'bg-yellow-500' :
                                                                      'bg-green-500'
                                                                 }`}
                                                            style={{ width: getPasswordStrengthWidth() }}
                                                       ></div>
                                                  </div>
                                                  <span className={`text-xs ml-2 ${strengthInfo.color}`}>
                                                       {strengthInfo.text}
                                                  </span>
                                             </div>

                                             <div className="grid grid-cols-2 gap-2 text-xs">
                                                  <div className="flex items-center gap-1">
                                                       {passwordStrength.hasMinLength ? (
                                                            <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                                       ) : (
                                                            <XCircleIcon className="w-4 h-4 text-slate-400" />
                                                       )}
                                                       <span className={passwordStrength.hasMinLength ? 'text-green-500' : 'text-slate-500'}>
                                                            Min 6 chars
                                                       </span>
                                                  </div>
                                                  <div className="flex items-center gap-1">
                                                       {passwordStrength.hasNumber ? (
                                                            <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                                       ) : (
                                                            <XCircleIcon className="w-4 h-4 text-slate-400" />
                                                       )}
                                                       <span className={passwordStrength.hasNumber ? 'text-green-500' : 'text-slate-500'}>
                                                            One number
                                                       </span>
                                                  </div>
                                                  <div className="flex items-center gap-1">
                                                       {passwordStrength.hasUpperCase ? (
                                                            <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                                       ) : (
                                                            <XCircleIcon className="w-4 h-4 text-slate-400" />
                                                       )}
                                                       <span className={passwordStrength.hasUpperCase ? 'text-green-500' : 'text-slate-500'}>
                                                            Uppercase
                                                       </span>
                                                  </div>
                                                  <div className="flex items-center gap-1">
                                                       {passwordStrength.hasSpecialChar ? (
                                                            <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                                       ) : (
                                                            <XCircleIcon className="w-4 h-4 text-slate-400" />
                                                       )}
                                                       <span className={passwordStrength.hasSpecialChar ? 'text-green-500' : 'text-slate-500'}>
                                                            Special char
                                                       </span>
                                                  </div>
                                             </div>
                                        </div>
                                   )}

                                   {errors.password && (
                                        <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                                   )}
                              </div>

                              {/* Confirm Password Field */}
                              <div className="flex flex-col gap-1">
                                   <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Confirm Password
                                   </label>
                                   <div className="relative">
                                        <LockClosedIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                             type={showConfirmPassword ? "text" : "password"}
                                             name="confirmPassword"
                                             value={formData.confirmPassword}
                                             onChange={handleChange}
                                             className={`w-full pl-10 pr-12 py-3 rounded-xl border ${errors.confirmPassword
                                                  ? 'border-red-500 focus:ring-red-500'
                                                  : 'border-slate-200 dark:border-slate-700 focus:ring-[#5048e5]'
                                                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:border-transparent transition-all outline-none`}
                                             placeholder="••••••••"
                                        />
                                        <button
                                             type="button"
                                             onClick={toggleConfirmPasswordVisibility}
                                             className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#5048e5] transition-colors"
                                        >
                                             {showConfirmPassword ? (
                                                  <EyeSlashIcon className="w-5 h-5" />
                                             ) : (
                                                  <EyeIcon className="w-5 h-5" />
                                             )}
                                        </button>
                                   </div>
                                   {errors.confirmPassword && (
                                        <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
                                   )}
                              </div>

                              {/* Register Button */}
                              <button
                                   type="submit"
                                   disabled={isLoading}
                                   className="w-full bg-[#5048e5] hover:bg-[#5048e5]/90 text-white font-bold py-3 px-4 rounded-xl mt-6 transition-all shadow-lg shadow-[#5048e5]/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                              >
                                   {isLoading ? (
                                        <>
                                             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                             <span>Creating Account...</span>
                                        </>
                                   ) : (
                                        <>
                                             <span>Create Account</span>
                                             <ArrowRightOnRectangleIcon className="w-5 h-5" />
                                        </>
                                   )}
                              </button>
                         </form>

                         {/* Footer Links */}
                         <div className="mt-8 text-center">
                              <p className="text-slate-500 dark:text-slate-400 text-sm">
                                   Already have an account?{' '}
                                   <Link
                                        to="/login"
                                        className="text-[#5048e5] font-bold hover:underline hover:text-[#5048e5]/80 transition-all"
                                   >
                                        Sign in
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

export default Register;