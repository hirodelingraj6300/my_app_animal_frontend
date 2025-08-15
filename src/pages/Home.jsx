import React from 'react';
import { Link } from 'react-router-dom';
import '@ant-design/v5-patch-for-react-19';
import '../App.css'


const Home = () => {
  return (
    <div className="home-container">
      <h1>🐾 Welcome to the Animal World 🐾</h1>
      <p>Join us to explore and care for amazing animals.</p>
      <Link to="/register" className="signup-button">Sign Up</Link>
      <br />
      <Link to="/login" className="auth-button">Login</Link>
    </div>
  );
};

export default Home;
