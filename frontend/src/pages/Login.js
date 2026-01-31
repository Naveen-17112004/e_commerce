import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Auth.css';

const Login = () => {
  const [isAdminTab, setIsAdminTab] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Check if user is admin when admin tab is active
      if (isAdminTab) {
        // Get fresh user data to check role
        setTimeout(() => {
          const userData = JSON.parse(localStorage.getItem('user'));
          if (userData && userData.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            setError('Admin access required. Your account is not an admin.');
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }, 100);
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form-wrapper">
        {/* Tab Buttons */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${!isAdminTab ? 'active' : ''}`}
            onClick={() => {
              setIsAdminTab(false);
              setError('');
              setFormData({ email: '', password: '' });
            }}
          >
            🛍️ Customer Login
          </button>
          <button
            className={`auth-tab ${isAdminTab ? 'active' : ''}`}
            onClick={() => {
              setIsAdminTab(true);
              setError('');
              setFormData({ email: '', password: '' });
            }}
          >
            👨‍💼 Admin Login
          </button>
        </div>

        <div className="auth-form">
          <h2>{isAdminTab ? 'Admin Dashboard Login' : 'Customer Login'}</h2>
          {isAdminTab && (
            <div className="admin-info">
              🔐 Secure Admin Area - Enter your admin credentials
            </div>
          )}
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={isAdminTab ? "Enter your admin email" : "Enter your email"}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Logging in...' : isAdminTab ? 'Admin Login' : 'Login'}
            </button>
          </form>
          {!isAdminTab && (
            <p className="auth-link">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
