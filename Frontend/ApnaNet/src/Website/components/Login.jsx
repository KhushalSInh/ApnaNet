// src/components/Login.jsx
import { useState } from 'react';

const Login = () => {
     const [isLogin, setIsLogin] = useState(true);
     const [formData, setFormData] = useState({
          email: '',
          password: '',
          name: '',
          confirmPassword: ''
     });

     const handleChange = (e) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          });
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          // Handle authentication here
          if (isLogin) {
               alert('Login successful!');
          } else {
               alert('Registration successful!');
          }
     };

     return (
          <div className="max-w-md mx-auto">
               <div className="bg-white p-8 rounded-2xl shadow-lg">
                    {/* Logo */}
                    <div className="text-center mb-8">
                         <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl mb-4">
                              <span className="text-white text-2xl font-bold">A</span>
                         </div>
                         <h2 className="text-3xl font-bold mb-2">
                              {isLogin ? 'Welcome Back!' : 'Join pnaNet'}
                         </h2>
                         <p className="text-gray-600">
                              {isLogin ? 'Sign in to your account' : 'Create your account'}
                         </p>
                         <p className="text-sm text-blue-500 mt-1">"Apno se jude raho."</p>
                    </div>

                    {/* Toggle */}
                    <div className="flex mb-6 bg-gray-100 p-1 rounded-lg">
                         <button
                              onClick={() => setIsLogin(true)}
                              className={`flex-1 py-2 rounded-md font-medium ${isLogin ? 'bg-white shadow' : ''}`}
                         >
                              Login
                         </button>
                         <button
                              onClick={() => setIsLogin(false)}
                              className={`flex-1 py-2 rounded-md font-medium ${!isLogin ? 'bg-white shadow' : ''}`}
                         >
                              Register
                         </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>
                         {!isLogin && (
                              <div className="mb-4">
                                   <label className="block text-gray-700 mb-2">Full Name</label>
                                   <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        required={!isLogin}
                                   />
                              </div>
                         )}

                         <div className="mb-4">
                              <label className="block text-gray-700 mb-2">Email</label>
                              <input
                                   type="email"
                                   name="email"
                                   value={formData.email}
                                   onChange={handleChange}
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                   required
                              />
                         </div>

                         <div className="mb-4">
                              <label className="block text-gray-700 mb-2">Password</label>
                              <input
                                   type="password"
                                   name="password"
                                   value={formData.password}
                                   onChange={handleChange}
                                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                   required
                              />
                         </div>

                         {!isLogin && (
                              <div className="mb-6">
                                   <label className="block text-gray-700 mb-2">Confirm Password</label>
                                   <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        required={!isLogin}
                                   />
                              </div>
                         )}

                         {isLogin && (
                              <div className="flex justify-between items-center mb-6">
                                   <label className="flex items-center">
                                        <input type="checkbox" className="mr-2" />
                                        <span className="text-sm">Remember me</span>
                                   </label>
                                   <button type="button" className="text-blue-600 text-sm font-medium">
                                        Forgot password?
                                   </button>
                              </div>
                         )}

                         <button
                              type="submit"
                              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold mb-4 hover:opacity-90 transition-opacity"
                         >
                              {isLogin ? 'Sign In' : 'Create Account'}
                         </button>

                         {isLogin && (
                              <p className="text-center text-gray-600">
                                   Don't have an account?{' '}
                                   <button
                                        type="button"
                                        onClick={() => setIsLogin(false)}
                                        className="text-blue-600 font-medium"
                                   >
                                        Sign up
                                   </button>
                              </p>
                         )}
                    </form>

                    {/* Social Login */}
                    <div className="mt-8">
                         <div className="flex items-center mb-4">
                              <div className="flex-grow border-t border-gray-300"></div>
                              <span className="mx-4 text-gray-500">Or continue with</span>
                              <div className="flex-grow border-t border-gray-300"></div>
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                              <button className="flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                                   <span>Google</span>
                              </button>
                              <button className="flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                                   <span>Facebook</span>
                              </button>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Login;