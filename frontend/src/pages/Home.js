import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to FurnitureHub</h1>
        <p>Your trusted furniture store</p>
        {!user ? (
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        ) : (
          <div className="cta-buttons">
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>

      <div className="features">
        <div className="feature">
          <h3>�️ Premium Furniture Collection</h3>
          <p>Explore our wide range of quality furniture for every room</p>
        </div>
        <div className="feature">
          <h3>🚚 Fast Delivery</h3>
          <p>Quick and safe delivery to multiple addresses</p>
        </div>
        <div className="feature">
          <h3>💳 Secure Shopping</h3>
          <p>Safe payment and secure account management</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
