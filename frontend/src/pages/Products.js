import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const { user } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, [category, search, sortBy]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;

      const response = await axios.get('/api/products', { params });
      let products = response.data.products;

      // Sort products
      if (sortBy === 'price-low') {
        products.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-high') {
        products.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        products.sort((a, b) => b.rating - a.rating);
      }

      setProducts(products);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      alert('Please login first');
      return;
    }

    try {
      const response = await axios.post('/api/cart/add', {
        productId,
        quantity: 1,
      });
      alert('✅ Added to cart!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <div className="products-page">
      {/* Header */}
      <div className="products-header">
        <h1>🛋️ Furniture Shop</h1>
        <p>Discover premium furniture for your home</p>
      </div>

      {/* Filters & Sorting */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search furniture..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          <option value="Sofa">🛋️ Sofa</option>
          <option value="Chair">🪑 Chair</option>
          <option value="Table">🪑 Table</option>
          <option value="Bed">🛏️ Bed</option>
          <option value="Cabinet">📦 Cabinet</option>
          <option value="Desk">🖥️ Desk</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="filter-select"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="products-section">
          {products.length > 0 ? (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product._id} className="product-card">
                  <div className="product-image-wrapper">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="product-image"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x300?text=Furniture';
                      }}
                    />
                    {product.stock < 5 && product.stock > 0 && (
                      <span className="stock-badge">Only {product.stock} left!</span>
                    )}
                    {product.stock === 0 && (
                      <span className="out-of-stock-badge">Out of Stock</span>
                    )}
                  </div>

                  <div className="product-details">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <p className="product-description">{product.description.substring(0, 60)}...</p>

                    <div className="product-rating">
                      <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
                      <span className="rating-text">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>

                    <div className="product-footer">
                      <div className="price-section">
                        <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="original-price">₹{Math.round(product.price * 1.2).toLocaleString('en-IN')}</span>
                        <span className="discount">20% off</span>
                      </div>

                      {product.stock > 0 ? (
                        <button
                          className="btn-add-cart"
                          onClick={() => handleAddToCart(product._id)}
                        >
                          🛒 Add to Cart
                        </button>
                      ) : (
                        <button className="btn-out-of-stock" disabled>
                          Out of Stock
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>📦 No products found</p>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* Results Count */}
      {products.length > 0 && (
        <div className="results-info">
          Showing {products.length} products
        </div>
      )}
    </div>
  );
};

export default Products;
