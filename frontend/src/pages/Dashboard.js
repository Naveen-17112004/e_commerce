import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    addressType: 'home',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
    country: 'India',
    isDefault: false,
  });

  // Fetch addresses
  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const response = await axios.get('/api/addresses');
      setAddresses(response.data.addresses);
    } catch (err) {
      setError('Failed to fetch addresses');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingId) {
        await axios.put(`/api/addresses/${editingId}`, formData);
        setSuccess('Address updated successfully');
        setEditingId(null);
      } else {
        await axios.post('/api/addresses', formData);
        setSuccess('Address added successfully');
      }
      resetForm();
      fetchAddresses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save address');
    }
  };

  const handleEditAddress = (address) => {
    setFormData(address);
    setEditingId(address._id);
    setShowAddressForm(true);
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await axios.delete(`/api/addresses/${id}`);
        setSuccess('Address deleted successfully');
        fetchAddresses();
      } catch (err) {
        setError('Failed to delete address');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      addressType: 'home',
      fullName: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      pinCode: '',
      country: 'India',
      isDefault: false,
    });
    setEditingId(null);
    setShowAddressForm(false);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>User Dashboard</h1>
        <div className="user-info">
          <p>
            <strong>Name:</strong> {user?.name}
          </p>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Role:</strong> {user?.role}
          </p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="address-section">
          <div className="section-header">
            <h2>My Addresses ({addresses.length})</h2>
            <button
              className="btn-add"
              onClick={() => {
                resetForm();
                setShowAddressForm(!showAddressForm);
              }}
            >
              {showAddressForm ? 'Cancel' : '+ Add Address'}
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {showAddressForm && (
            <form className="address-form" onSubmit={handleAddAddress}>
              <div className="form-row">
                <div className="form-group">
                  <label>Address Type</label>
                  <select
                    name="addressType"
                    value={formData.addressType}
                    onChange={handleInputChange}
                  >
                    <option value="home">Home</option>
                    <option value="office">Office</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Pin Code</label>
                  <input
                    type="text"
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full">
                  <label>Street Address</label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="isDefault"
                    checked={formData.isDefault}
                    onChange={handleInputChange}
                  />
                  Set as default address
                </label>
              </div>

              <button type="submit" className="btn-submit">
                {editingId ? 'Update Address' : 'Add Address'}
              </button>
            </form>
          )}

          <div className="addresses-list">
            {addresses.length === 0 ? (
              <p className="no-addresses">No addresses added yet</p>
            ) : (
              addresses.map((address) => (
                <div key={address._id} className="address-card">
                  <div className="address-header">
                    <h3>{address.fullName}</h3>
                    {address.isDefault && <span className="badge-default">Default</span>}
                    <span className="address-type">{address.addressType}</span>
                  </div>
                  <div className="address-details">
                    <p>{address.street}</p>
                    <p>
                      {address.city}, {address.state} - {address.pinCode}
                    </p>
                    <p>{address.country}</p>
                    <p className="phone">Phone: {address.phone}</p>
                  </div>
                  <div className="address-actions">
                    <button
                      className="btn-edit"
                      onClick={() => handleEditAddress(address)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteAddress(address._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
