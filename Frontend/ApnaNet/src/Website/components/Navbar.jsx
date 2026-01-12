// src/components/Navbar.jsx
import { useState } from 'react';

const WebNavbar = ({ setCurrentSection }) => {
     const [isMenuOpen, setIsMenuOpen] = useState(false);

     const navItems = [
          { id: 'home', label: 'Home' },
          { id: 'features', label: 'Features' },
          { id: 'about', label: 'AboutUs' },
          { id: 'contact', label: 'Contactus' },
     ];

     return (
          <nav className="bg-white shadow-lg sticky top-0 z-50">
               <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                         {/* Logo Section */}
                         <div
                              className="flex items-center space-x-2 cursor-pointer"
                              onClick={() => setCurrentSection('home')}
                         >
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                   <span className="text-white font-bold text-lg">A</span>
                              </div>
                              <div className="flex flex-col">
                                   <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        pnaNet
                                   </span>
                                   <span className="text-xs text-gray-500 -mt-1">
                                        Apno se jude raho.
                                   </span>
                              </div>
                         </div>

                         {/* Desktop Navigation */}
                         <div className="hidden md:flex items-center space-x-8">
                              {navItems.map((item) => (
                                   <button
                                        key={item.id}
                                        onClick={() => setCurrentSection(item.id)}
                                        className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200"
                                   >
                                        {item.label}
                                   </button>
                              ))}
                              <button
                                   onClick={() => setCurrentSection('login')}
                                   className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200"
                              >
                                   Login
                              </button>
                         </div>

                         {/* Mobile Menu Button */}
                         <button
                              className="md:hidden text-gray-700"
                              onClick={() => setIsMenuOpen(!isMenuOpen)}
                         >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   {isMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                   ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                   )}
                              </svg>
                         </button>
                    </div>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                         <div className="md:hidden py-4 border-t">
                              <div className="flex flex-col space-y-4">
                                   {navItems.map((item) => (
                                        <button
                                             key={item.id}
                                             onClick={() => {
                                                  setCurrentSection(item.id);
                                                  setIsMenuOpen(false);
                                             }}
                                             className="text-gray-700 hover:text-blue-600 font-medium py-2"
                                        >
                                             {item.label}
                                        </button>
                                   ))}
                                   <button
                                        onClick={() => {
                                             setCurrentSection('login');
                                             setIsMenuOpen(false);
                                        }}
                                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium w-full"
                                   >
                                        Login
                                   </button>
                              </div>
                         </div>
                    )}
               </div>
          </nav>
     );
};

export default WebNavbar;