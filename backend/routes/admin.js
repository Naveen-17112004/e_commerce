const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
  getCategories,
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');

// Admin auth middleware
const adminAuth = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.',
    });
  }
};

// Apply protect middleware to all routes
router.use(protect);
router.use(adminAuth);

// Dashboard routes
router.get('/stats', getDashboardStats);

// Product routes
router.get('/products', getAllProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Order routes
router.get('/orders', getAllOrders);
router.put('/orders/:id', updateOrderStatus);

// User routes
router.get('/users', getAllUsers);

// Category routes
router.get('/categories', getCategories);

module.exports = router;
