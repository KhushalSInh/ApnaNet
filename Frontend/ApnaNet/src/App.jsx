// src/App.jsx
import { useState } from 'react'
import './App.css'
import Website from './Website/web'; // Import your Website component
// import Chat from './Chat/Chat'; // You'll create this later
// import Dashboard from './Dashboard/Dashboard'; // You'll create this later

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false); // Initially not logged in
  const [userData, setUserData] = useState(null);

  // Handle login success
  const handleLoginSuccess = (userData) => {
    setUserData(userData);
    setIsLoggedIn(true);
  };

  // Handle logout
  const handleLogout = () => {
    setUserData(null);
    setIsLoggedIn(false);
  };

  return (
    <>
      <Website onLoginSuccess={handleLoginSuccess} />
     
    </>
  )
}

export default App