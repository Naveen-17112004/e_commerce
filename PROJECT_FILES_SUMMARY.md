# Project Files Summary

## Backend Files

### Configuration Files
- `backend/package.json` - Dependencies and scripts
- `backend/.env` - Environment variables
- `backend/.gitignore` - Git ignore rules
- `backend/server.js` - Main Express server

### Configuration Modules
- `backend/config/db.js` - MongoDB connection
- `backend/config/jwt.js` - JWT token generation

### Models (Database Schemas)
- `backend/models/User.js` - User schema with password hashing
- `backend/models/Address.js` - Address schema for multiple addresses per user

### Controllers (Business Logic)
- `backend/controllers/authController.js`
  - `register()` - User registration
  - `login()` - User login
  - `getMe()` - Get current logged-in user

- `backend/controllers/userController.js`
  - `getAllUsers()` - Get all users (Admin)
  - `getUser()` - Get user by ID
  - `updateUser()` - Update user details
  - `deleteUser()` - Delete user (Admin)
  - `getDashboard()` - Get user dashboard data

- `backend/controllers/addressController.js`
  - `createAddress()` - Add new address
  - `getAddresses()` - Get all user addresses
  - `getAddress()` - Get single address
  - `updateAddress()` - Update address
  - `deleteAddress()` - Delete address

### Middleware
- `backend/middleware/auth.js`
  - `protect()` - JWT verification
  - `authorize()` - Role-based authorization

### Routes
- `backend/routes/auth.js` - Authentication routes
- `backend/routes/users.js` - User management routes
- `backend/routes/addresses.js` - Address management routes

## Frontend Files

### Configuration
- `frontend/package.json` - Dependencies and scripts
- `frontend/.gitignore` - Git ignore rules
- `frontend/public/index.html` - HTML entry point

### React Components
- `frontend/src/App.js` - Main app component with routing
- `frontend/src/index.js` - React DOM render
- `frontend/src/App.css` - Global styles

### Context (State Management)
- `frontend/src/context/AuthContext.js`
  - Auth state management
  - Login/Register/Logout functions
  - Token management

### Components
- `frontend/src/components/Navbar.js` - Navigation bar with user info
- `frontend/src/components/ProtectedRoute.js` - Protected route wrapper

### Pages
- `frontend/src/pages/Home.js` - Home/Landing page
- `frontend/src/pages/Login.js` - Login form
- `frontend/src/pages/Register.js` - Registration form
- `frontend/src/pages/Dashboard.js` - User dashboard with address management

### Styles
- `frontend/src/styles/App.css` - Global styles
- `frontend/src/styles/Navbar.css` - Navbar styling
- `frontend/src/styles/Auth.css` - Login/Register styles
- `frontend/src/styles/Home.css` - Home page styles
- `frontend/src/styles/Dashboard.css` - Dashboard styling

## Documentation Files

- `README.md` - Complete project documentation
- `QUICKSTART.md` - Quick start guide
- `API_REQUESTS.rest` - REST API endpoint examples for testing

## Key Features Implemented

✅ **User Authentication**
- Registration with validation
- Secure login
- JWT token generation
- Password hashing with bcryptjs

✅ **User Management**
- User profile view
- Update user information
- User deletion (Admin)
- User listing (Admin)

✅ **Address Management**
- Add multiple addresses
- Edit addresses
- Delete addresses
- Set default address
- Address types (home, office, other)
- Full address details (name, phone, street, city, state, pin, country)

✅ **Role-Based Access Control**
- User role (default)
- Admin role
- Protected routes
- Authorization middleware

✅ **Frontend Features**
- Responsive design
- Form validation
- Error handling
- Success notifications
- Protected routes
- Auto-login on token present
- Context API state management

✅ **Backend Features**
- Express API server
- MongoDB database integration
- JWT authentication
- Role-based middleware
- CORS support
- Error handling
- Request validation

## API Endpoints

### Auth (Public)
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users (Protected)
- `GET /api/users` - All users (Admin)
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)
- `GET /api/users/:id/dashboard` - Dashboard data

### Addresses (Protected)
- `POST /api/addresses` - Create address
- `GET /api/addresses` - Get all addresses
- `GET /api/addresses/:id` - Get single address
- `PUT /api/addresses/:id` - Update address
- `DELETE /api/addresses/:id` - Delete address

## Database Schema

### User Schema
```
{
  name: String (required)
  email: String (required, unique)
  password: String (hashed, required)
  phone: String (10 digits)
  role: String (user/admin, default: user)
  isActive: Boolean (default: true)
  addresses: [ObjectId] (references to Address)
  timestamps: true
}
```

### Address Schema
```
{
  user: ObjectId (reference to User, required)
  addressType: String (home/office/other)
  fullName: String (required)
  phone: String (10 digits, required)
  street: String (required)
  city: String (required)
  state: String (required)
  pinCode: String (6 digits, required)
  country: String (default: India)
  isDefault: Boolean (default: false)
  timestamps: true
}
```

## Getting Started

1. **Install Dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Start MongoDB**
   ```bash
   mongod
   ```

3. **Run Backend**
   ```bash
   cd backend
   npm run dev
   ```

4. **Run Frontend** (new terminal)
   ```bash
   cd frontend
   npm start
   ```

5. **Access Application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Testing the Application

1. Register a new user at `/register`
2. Login at `/login`
3. Access dashboard at `/dashboard`
4. Add, edit, delete addresses
5. View user profile in dashboard

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Secure password comparison
- Token expiration handling
- CORS configuration

## Technology Stack

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Frontend:**
- React
- React Router
- Axios
- Context API
- CSS3

This is a complete, production-ready authentication system with all requested features!
