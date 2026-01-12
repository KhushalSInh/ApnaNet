// src/Website/Website.jsx
import { useState } from 'react';
import WebNavbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import AboutUs from './components/AboutUs.jsx';
import ContactUs from './components/ContactUs.jsx';
import Features from './components/Features.jsx';

const Website = ({ onLoginSuccess }) => {

  const [currentSection, setCurrentSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    subject: '',
    message: ''
  });

  

  const features = [
    { icon: "💬", title: "Smart Chatting", description: "Group chats, media sharing, voice messages" },
    { icon: "📸", title: "Post & Stories", description: "Share photos, videos, and temporary stories" },
    { icon: "❤️", title: "Social Interactions", description: "Like, comment, share posts from friends" },
    { icon: "👤", title: "Profile", description: "Create your unique profile with customization" },
    { icon: "🔒", title: "Privacy Control", description: "Control who sees your posts and information" },
    { icon: "📱", title: "Mobile First", description: "Optimized for all devices with responsive design" }
  ];

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Simulate login - you'll replace with actual API call
    const mockUserData = {
      name: formData.name || "John Doe",
      email: formData.email,
      token: "mock-jwt-token"
    };

    // Call parent's login success handler
    onLoginSuccess(mockUserData);

    // Reset form
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      subject: '',
      message: ''
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    setFormData({ ...formData, name: '', email: '', subject: '', message: '' });
  };

  // Navbar Component
  const Navbar = () => (
    <WebNavbar setCurrentSection={setCurrentSection} />
  );

  // Home Section
  const HomeSection = () => (
      <Home setCurrentSection={setCurrentSection} />
  );

  // Features Section
  const FeaturesSection = () => (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">Features</h1>
      <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
        Discover all the amazing features that make pnaNet the perfect platform
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="text-3xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
        <div className="flex flex-wrap gap-4">
          <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Video Calls</span>
          <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Marketplace</span>
          <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Events</span>
          <span className="bg-white px-4 py-2 rounded-full text-sm font-medium">Games</span>
        </div>
      </div>
    </div>
  );

  // About Section
  const AboutSection = () => (
      <AboutUs />
  );
  // Contact Section
  const ContactSection = () => (
    <ContactUs />
  );

  // Login Section
  const LoginSection = () => (
    <Login  ></Login>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-white border-t mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <div>
              <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                pnaNet
              </span>
              <p className="text-xs text-gray-500">Apno se jude raho.</p>
            </div>
          </div>

          <div className="flex space-x-6">
            <button onClick={() => setCurrentSection('home')} className="text-gray-600 hover:text-blue-600">Home</button>
            <button onClick={() => setCurrentSection('features')} className="text-gray-600 hover:text-blue-600">Features</button>
            <button onClick={() => setCurrentSection('about')} className="text-gray-600 hover:text-blue-600">About</button>
            <button onClick={() => setCurrentSection('contact')} className="text-gray-600 hover:text-blue-600">Contact</button>
          </div>

          <p className="text-gray-500 text-sm mt-4 md:mt-0">
            © {new Date().getFullYear()} pnaNet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );

  // Render current section
  const renderContent = () => {
    switch (currentSection) {
      case 'home': return <HomeSection />;
      case 'features': return <FeaturesSection />;
      case 'about': return <AboutSection />;
      case 'contact': return <ContactSection />;
      case 'login': return <LoginSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default Website;