// src/components/ContactUs.jsx
import { useState } from 'react';

const ContactUs = () => {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          subject: '',
          message: ''
     });

     const handleChange = (e) => {
          setFormData({
               ...formData,
               [e.target.name]: e.target.value
          });
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          // Handle form submission here
          alert('Message sent successfully!');
          setFormData({ name: '', email: '', subject: '', message: '' });
     };

     return (
          <div className="max-w-4xl mx-auto">
               <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">Contact Us</h1>
               <p className="text-gray-600 text-center mb-8">
                    Have questions? We're here to help!
               </p>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-6">
                         <div className="bg-white p-6 rounded-xl shadow-md">
                              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                   <span className="text-2xl">📍</span>
                              </div>
                              <h3 className="font-bold text-lg mb-2">Our Location</h3>
                              <p className="text-gray-600">123 Social Street, Digital City</p>
                         </div>

                         <div className="bg-white p-6 rounded-xl shadow-md">
                              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                                   <span className="text-2xl">📧</span>
                              </div>
                              <h3 className="font-bold text-lg mb-2">Email Us</h3>
                              <p className="text-gray-600">support@pnanet.com</p>
                         </div>

                         <div className="bg-white p-6 rounded-xl shadow-md">
                              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                                   <span className="text-2xl">📞</span>
                              </div>
                              <h3 className="font-bold text-lg mb-2">Call Us</h3>
                              <p className="text-gray-600">+1 (555) 123-4567</p>
                         </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                         <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                   <div>
                                        <label className="block text-gray-700 mb-2">Name</label>
                                        <input
                                             type="text"
                                             name="name"
                                             value={formData.name}
                                             onChange={handleChange}
                                             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                             required
                                        />
                                   </div>
                                   <div>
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
                              </div>

                              <div className="mb-6">
                                   <label className="block text-gray-700 mb-2">Subject</label>
                                   <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        required
                                   />
                              </div>

                              <div className="mb-6">
                                   <label className="block text-gray-700 mb-2">Message</label>
                                   <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="5"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        required
                                   ></textarea>
                              </div>

                              <button
                                   type="submit"
                                   className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                              >
                                   Send Message
                              </button>
                         </form>
                    </div>
               </div>
          </div>
     );
};

export default ContactUs;