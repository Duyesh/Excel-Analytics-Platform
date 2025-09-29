import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import DarkModeToggle from './components/DarkModeToggle';
import Home from './pages/home';
import Register from './pages/register';
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import './pages/navbar.css';

function AppWrapper() {
  const navigate = useNavigate();
  const [isLoggedIn ,setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <>
      <nav className='navbar'>
        <div className='navbar-logo'>
          <i className='bx bx-bar-chart'></i> Excel Analytics Platform
        </div>

        <div className="spacer"></div>

        <div className='navbar-links'>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : '' }>
            <i className='bx bx-home'></i> Home
          </NavLink>

          {!isLoggedIn && (
            <>
              <NavLink to="/register" className={({ isActive }) => isActive ? 'active' : ''}>
                <i className='bx bx-user-plus'></i> Register
              </NavLink>
              <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>
                <i className='bx bx-log-in-circle'></i> Login
              </NavLink>
            </>
          )}

          {isLoggedIn && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                <i className='bx bx-grid-alt'></i> Dashboard
              </NavLink>
              <button onClick={handleLogout}>
                <i className='bx bx-log-out-circle'></i> Logout
              </button>
            </>
          )}
        </div>

        <div className="navbar-actions">
          <DarkModeToggle />
        </div>
      </nav>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/login" element={<Login onLogin = {() => setIsLoggedIn(true)} />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to = "/login" />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
