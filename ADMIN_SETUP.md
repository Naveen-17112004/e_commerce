# Admin Panel Setup & Usage Guide

## ✅ Quick Start

### 1. Create Admin User
Run this command in the backend directory to create the admin account:
```bash
cd d:\commerce\backend
node create-admin.js
```

**Default Admin Credentials:**
- Email: `admin@furniture.com`
- Password: `admin@123`

### 2. Start Backend & Frontend
```bash
# Terminal 1 - Backend
cd d:\commerce\backend
npm start

# Terminal 2 - Frontend
cd d:\commerce\frontend
npm start
```

### 3. Access Admin Panel
1. Go to http://localhost:3000
2. Click "👨‍💼 Admin Login" tab
3. Enter admin credentials
4. Click "Admin Login"

## 📊 Admin Dashboard Features

### Overview Tab
- **Total Products**: Live count from database
- **Total Users**: Total registered customers
- **Total Orders**: All placed orders
- **Total Revenue**: Sum of all order amounts

### Manage Products
- View all products with details (ID, Name, Category, Price, Stock, Rating)
- **Delete Products**: Click delete button to remove
- **Future Feature**: Add/Edit products

### Manage Categories
- View all unique categories with product count
- **Future Features**: Add/Edit/Delete categories

### Manage Orders
- View all customer orders with details
- **Filter by Status**: Pending, Confirmed, Shipped, Delivered, Cancelled
- **Update Status**: Click "Update" to change order status
- **View Details**: Click "View" to see full order information

### View Users
- See all registered customers
- View user info: Name, Email, Phone, Status, Join Date
- Users marked as "Active" have active accounts

## 🔧 Backend API Endpoints

All admin endpoints require:
- Bearer token authentication
- Admin role (role: 'admin')

### Stats
```
GET /api/admin/stats
Returns: totalProducts, totalUsers, totalOrders, totalRevenue
```

### Products
```
GET    /api/admin/products          - List all products
POST   /api/admin/products          - Create product
PUT    /api/admin/products/:id      - Update product
DELETE /api/admin/products/:id      - Delete product
```

### Orders
```
GET    /api/admin/orders            - List all orders
PUT    /api/admin/orders/:id        - Update order status
```

### Users
```
GET    /api/admin/users             - List all regular users
```

### Categories
```
GET    /api/admin/categories        - List categories with count
```

## 🛡️ Security Features

1. **Admin Role Verification**: Only users with `role: 'admin'` can access
2. **JWT Authentication**: All requests require valid token
3. **Route Protection**: Admin middleware validates permissions
4. **Password Hashing**: Passwords stored securely with bcrypt

## 📝 Database Models Updated

### User Model
- Added `role` field: 'user' (default) or 'admin'
- Admin users created through create-admin.js script

### Order Model
- Properly linked to User, Product, and Address
- Supports population of related data
- Fixed populate chain issue

## 🚀 What's Working

✅ Admin authentication with login
✅ Dashboard statistics from database
✅ View all products
✅ Delete products
✅ View all orders with customer details
✅ Update order status
✅ View all users
✅ View categories with product counts
✅ Real-time data from MongoDB

## 📋 Future Enhancements

- Add product create/edit forms
- Add category create/edit/delete
- Search and filter functionality
- Bulk operations
- Admin activity logs
- Advanced analytics
- Export reports

## 🐛 Troubleshooting

**Issue**: Admin login fails
- Ensure create-admin.js was run successfully
- Check database connection
- Verify JWT_SECRET in .env

**Issue**: No data showing in dashboard
- Check backend is running (port 5000)
- Verify database has data (run seed.js)
- Check browser console for API errors

**Issue**: 403 Forbidden error
- Ensure user has admin role
- Verify JWT token is valid
- Check admin middleware in routes

## 📞 Support

For issues, check:
1. Backend logs in terminal
2. Browser console (F12)
3. Database connection status
4. .env file configuration
