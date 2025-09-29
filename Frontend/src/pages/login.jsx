import React, { useState } from "react";
import axios from "axios";

import './login.css';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("✅ Login successful!");
      console.log(res.data);

      // Call the onLogin function to update App state
      if (onLogin) onLogin();

      navigate("/"); // Redirect to Home
    } catch (err) {
      alert(" Login failed. Check email or password.");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="login-form">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        <form onSubmit={handleLogin} className="login-content">
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />

          <label>Password:</label>
          <input
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />

          <button type="submit" onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              backgroundColor: isHovered ? '#43a047' : '#2563eb',
              color: 'white',
              padding: '0.6rem 1rem',
              width: '100%',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              textAlign: 'center',
              display: 'inline-block',
              transition: 'background-color 0.2s ease-in-out',
            }}
          >Login
          </button>

        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register">SignUp</Link> 
        </p>

      </div>
    </div>
  );
}

export default Login;
