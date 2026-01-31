import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/orders');
      setOrders(response.data.orders);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      const response = await axios.put(`/api/orders/${orderId}/cancel`);
      setOrders(orders.map((order) =>
        order._id === orderId ? response.data.order : order
      ));
      alert('Order cancelled successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel order');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return '#ff9800';
      case 'Confirmed':
        return '#2196f3';
      case 'Shipped':
        return '#9c27b0';
      case 'Delivered':
        return '#4caf50';
      case 'Cancelled':
        return '#f44336';
      default:
        return '#757575';
    }
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-container">
      <h1>Order History</h1>

      {error && <div className="error-message">{error}</div>}

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div
                className="order-header"
                onClick={() =>
                  setExpandedOrder(
                    expandedOrder === order._id ? null : order._id
                  )
                }
              >
                <div className="order-info">
                  <p className="order-number">Order: {order.orderNumber}</p>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="order-status-price">
                  <span
                    className="order-status"
                    style={{ backgroundColor: getStatusColor(order.orderStatus) }}
                  >
                    {order.orderStatus}
                  </span>
                  <p className="order-price">₹{order.totalPrice}</p>
                </div>

                <span className="expand-icon">
                  {expandedOrder === order._id ? '▼' : '▶'}
                </span>
              </div>

              {expandedOrder === order._id && (
                <div className="order-details">
                  <div className="details-section">
                    <h4>Items</h4>
                    <ul>
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.product?.name} x {item.quantity} - ₹
                          {item.price * item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="details-section">
                    <h4>Shipping Address</h4>
                    <p>{order.shippingAddress?.fullName}</p>
                    <p>
                      {order.shippingAddress?.street},
                      {order.shippingAddress?.city}
                    </p>
                    <p>
                      {order.shippingAddress?.state}{' '}
                      {order.shippingAddress?.zipCode}
                    </p>
                  </div>

                  <div className="details-section">
                    <h4>Order Summary</h4>
                    <p>Payment Method: {order.paymentMethod}</p>
                    <p>Payment Status: {order.paymentStatus}</p>
                    <p>Total: ₹{order.totalPrice}</p>
                  </div>

                  {order.orderStatus !== 'Shipped' &&
                    order.orderStatus !== 'Delivered' &&
                    order.orderStatus !== 'Cancelled' && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="btn-cancel-order"
                      >
                        Cancel Order
                      </button>
                    )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
