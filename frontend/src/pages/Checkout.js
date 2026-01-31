import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Checkout.css';

const Checkout = () => {
  const [cart, setCart] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const cartResponse = await axios.get('/api/cart');
      setCart(cartResponse.data.cart);

      const addressResponse = await axios.get('/api/addresses');
      setAddresses(addressResponse.data.addresses);

      if (addressResponse.data.addresses.length > 0) {
        setSelectedAddress(addressResponse.data.addresses[0]._id);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!selectedAddress) {
      alert('Please select a shipping address');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/orders', {
        shippingAddressId: selectedAddress,
        paymentMethod,
      });

      alert('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart) {
    return <div className="loading">Loading...</div>;
  }

  const tax = Math.round(cart.totalPrice * 0.1);
  const total = Math.round(cart.totalPrice + tax);

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="checkout-content">
        <div className="checkout-form">
          <form onSubmit={handlePlaceOrder}>
            <section>
              <h3>Shipping Address</h3>
              {addresses.length > 0 ? (
                <div className="address-list">
                  {addresses.map((address) => (
                    <label key={address._id} className="address-option">
                      <input
                        type="radio"
                        value={address._id}
                        checked={selectedAddress === address._id}
                        onChange={(e) => setSelectedAddress(e.target.value)}
                      />
                      <div className="address-details">
                        <p>{address.fullName}</p>
                        <p>{address.street}, {address.city}</p>
                        <p>{address.state} {address.zipCode}</p>
                        <p>Phone: {address.phone}</p>
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p>No addresses found. Please add an address first.</p>
              )}
            </section>

            <section>
              <h3>Payment Method</h3>
              <div className="payment-methods">
                <label>
                  <input
                    type="radio"
                    value="COD"
                    checked={paymentMethod === 'COD'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery (COD)
                </label>
              </div>
            </section>

            <button type="submit" disabled={loading} className="btn-place-order">
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.items.map((item) => (
              <div key={item._id} className="summary-item">
                <span>{item.product?.name}</span>
                <span>x{item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="summary-breakdown">
            <div className="breakdown-row">
              <span>Subtotal:</span>
              <span>₹{cart.totalPrice}</span>
            </div>
            <div className="breakdown-row">
              <span>Tax (10%):</span>
              <span>₹{tax}</span>
            </div>
            <div className="breakdown-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="breakdown-total">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
