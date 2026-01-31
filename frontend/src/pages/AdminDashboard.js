import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirect if not admin - must be called unconditionally
  useEffect(() => {
    if (!user) return; // Wait for user to load
    if (user.role !== 'admin') {
      navigate('/login');
    }
  }, [user, navigate]);

  // Fetch data when tab changes
  useEffect(() => {
    if (!user || user.role !== 'admin') return; // Don't fetch if not admin
    fetchAdminData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, user]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const response = await axios.get('/api/admin/stats');
        setStats(response.data.stats);
      } else if (activeTab === 'products') {
        const response = await axios.get('/api/admin/products');
        setProducts(response.data.products);
      } else if (activeTab === 'categories') {
        const response = await axios.get('/api/admin/categories');
        setCategories(response.data.categories);
      } else if (activeTab === 'orders') {
        const response = await axios.get('/api/admin/orders');
        setOrders(response.data.orders);
      } else if (activeTab === 'users') {
        const response = await axios.get('/api/admin/users');
        setUsers(response.data.users);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const deleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/admin/products/${productId}`);
        setProducts(products.filter(p => p._id !== productId));
        alert('Product deleted successfully');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  const updateOrderStatus = async (orderId) => {
    const newStatus = prompt('Enter new status (Pending, Confirmed, Shipped, Delivered, Cancelled):');
    if (newStatus) {
      try {
        await axios.put(`/api/admin/orders/${orderId}`, { orderStatus: newStatus });
        fetchAdminData();
        alert('Order updated successfully');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to update order');
      }
    }
  };

  const AdminOverview = () => (
    <div className="admin-overview">
      <h2>Dashboard Overview</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overview-cards">
          <div className="overview-card">
            <div className="card-icon">📦</div>
            <div className="card-content">
              <h3>Total Products</h3>
              <p className="card-number">{stats?.totalProducts || 0}</p>
            </div>
          </div>
          <div className="overview-card">
            <div className="card-icon">👥</div>
            <div className="card-content">
              <h3>Total Users</h3>
              <p className="card-number">{stats?.totalUsers || 0}</p>
            </div>
          </div>
          <div className="overview-card">
            <div className="card-icon">📋</div>
            <div className="card-content">
              <h3>Total Orders</h3>
              <p className="card-number">{stats?.totalOrders || 0}</p>
            </div>
          </div>
          <div className="overview-card">
            <div className="card-icon">💰</div>
            <div className="card-content">
              <h3>Total Revenue</h3>
              <p className="card-number">₹{stats?.totalRevenue?.toLocaleString() || 0}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const ManageProducts = () => (
    <div className="manage-section">
      <h2>Manage Products</h2>
      <button className="btn-add" onClick={() => alert('Add product feature coming soon')}>
        + Add New Product
      </button>
      {loading ? (
        <p>Loading...</p>
      ) : products.length > 0 ? (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product._id.slice(-6)}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>₹{product.price?.toLocaleString()}</td>
                  <td>{product.stock}</td>
                  <td>⭐ {product.rating || 0}</td>
                  <td>
                    <button className="btn-edit" onClick={() => alert('Edit feature coming soon')}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => deleteProduct(product._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No products found</p>
      )}
    </div>
  );

  const ManageCategories = () => (
    <div className="manage-section">
      <h2>Manage Categories</h2>
      <button className="btn-add" onClick={() => alert('Add category feature coming soon')}>
        + Add New Category
      </button>
      {loading ? (
        <p>Loading...</p>
      ) : categories.length > 0 ? (
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <h3>{category.name}</h3>
              <p>{category.count} Products</p>
              <button className="btn-edit" onClick={() => alert('Edit feature coming soon')}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => alert('Delete feature coming soon')}>
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No categories found</p>
      )}
    </div>
  );

  const ManageOrders = () => (
    <div className="manage-section">
      <h2>Manage Orders</h2>
      <div className="filters">
        <select className="filter-select">
          <option>All Status</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : orders.length > 0 ? (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6)}</td>
                  <td>{order.user?.name || 'Unknown'}</td>
                  <td>₹{order.totalPrice?.toLocaleString()}</td>
                  <td>
                    <span className={`status-${order.orderStatus?.toLowerCase()}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn-view" onClick={() => alert(JSON.stringify(order, null, 2))}>
                      View
                    </button>
                    <button className="btn-edit" onClick={() => updateOrderStatus(order._id)}>
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No orders found</p>
      )}
    </div>
  );

  const ViewUsers = () => (
    <div className="manage-section">
      <h2>View Users</h2>
      <div className="filters">
        <input type="text" placeholder="Search users..." className="search-input" />
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : users.length > 0 ? (
        <div className="table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map((userData) => (
                <tr key={userData._id}>
                  <td>#{userData._id.slice(-6)}</td>
                  <td>{userData.name}</td>
                  <td>{userData.email}</td>
                  <td>{userData.phone || 'N/A'}</td>
                  <td>
                    <span className="status-active">{userData.isActive ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td>{new Date(userData.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No users found</p>
      )}
    </div>
  );

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="admin-header">
          <h1>🛍️ Admin Panel</h1>
          <p>Furniture Shop Manager</p>
        </div>

        <nav className="admin-nav">
          <button
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button
            className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            📦 Manage Products
          </button>
          <button
            className={`nav-item ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            🏷️ Manage Categories
          </button>
          <button
            className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📋 Manage Orders
          </button>
          <button
            className={`nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 View Users
          </button>
        </nav>

        <div className="admin-footer">
          <div className="user-info">
            <p className="user-name">{user?.name}</p>
            <p className="user-email">{user?.email}</p>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-header-bar">
          <h2>Welcome, {user?.name}! 👋</h2>
          <div className="header-info">
            <span className="admin-badge">⭐ Admin</span>
          </div>
        </div>

        <div className="admin-main">
          {activeTab === 'overview' && <AdminOverview />}
          {activeTab === 'products' && <ManageProducts />}
          {activeTab === 'categories' && <ManageCategories />}
          {activeTab === 'orders' && <ManageOrders />}
          {activeTab === 'users' && <ViewUsers />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
