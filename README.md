# Commerce Application - MERN Stack

A complete authentication system built with React, Node.js, and MongoDB featuring user registration, JWT authentication, role management, and address management.

## Features

✅ **User Registration & Authentication**
- Secure user signup with email validation
- Password hashing using bcryptjs
- JWT token-based authentication

✅ **Login/Logout**
- Secure login with credentials validation
- Token storage in localStorage
- Auto-logout on token expiration

✅ **JWT Authentication**
- Token generation on login/register
- Protected routes with JWT verification
- Authorization header setup

✅ **Role Management**
- User roles (User / Admin)
- Role-based access control (RBAC)
- Admin-only endpoints

✅ **Address Management**
- Add multiple addresses per user
- Different address types (home, office, other)
- Edit and delete addresses
- Set default address
- Full address details (name, phone, street, city, state, pin code, country)

✅ **User Dashboard**
- View user profile information
- Manage all addresses
- Add, edit, delete addresses
- Address type and default status

## Project Structure

```
commerce/
├── backend/
│   ├── config/
│   │   ├── db.js           # MongoDB connection
│   │   └── jwt.js          # JWT token generation
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── userController.js    # User management
│   │   └── addressController.js # Address management
│   ├── middleware/
│   │   └── auth.js         # JWT verification & authorization
│   ├── models/
│   │   ├── User.js         # User schema
│   │   └── Address.js      # Address schema
│   ├── routes/
│   │   ├── auth.js         # Auth routes
│   │   ├── users.js        # User routes
│   │   └── addresses.js    # Address routes
│   ├── .env                # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # Express server setup
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Navigation bar
│   │   │   └── ProtectedRoute.js # Protected route wrapper
│   │   ├── context/
│   │   │   └── AuthContext.js   # Auth state management
│   │   ├── pages/
│   │   │   ├── Home.js          # Home page
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Register.js      # Registration page
│   │   │   └── Dashboard.js     # User dashboard
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Navbar.css
│   │   │   ├── Auth.css
│   │   │   ├── Home.css
│   │   │   └── Dashboard.css
│   │   ├── App.js
│   │   └── index.js
│   ├── .gitignore
│   └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

## Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/commerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/users/:id/dashboard` - Get dashboard data

### Addresses
- `POST /api/addresses` - Create address
- `GET /api/addresses` - Get all user addresses
- `GET /api/addresses/:id` - Get single address
- `PUT /api/addresses/:id` - Update address
- `DELETE /api/addresses/:id` - Delete address

## Usage

### Register a New User

1. Navigate to `/register`
2. Fill in name, email, password, and phone
3. Click "Register"
4. Redirect to dashboard automatically

### Login

1. Navigate to `/login`
2. Enter email and password
3. Click "Login"
4. Redirect to dashboard automatically

### Manage Addresses

1. Go to Dashboard after login
2. Click "+ Add Address"
3. Fill in address details:
   - Address Type (Home/Office/Other)
   - Full Name
   - Phone Number
   - Street Address
   - City
   - State
   - Pin Code
   - Country
4. Click "Add Address"
5. Edit or delete addresses from the list

### Admin Features

Admin users can:
- View all users
- Delete users
- Access user management endpoints

## Default Roles

- **User Role**: Can manage own profile and addresses
- **Admin Role**: Can manage all users and their data

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Protected routes
- ✅ Authorization middleware
- ✅ Role-based access control
- ✅ Secure password comparison
- ✅ Token expiration

## Technologies Used

### Backend
- Express.js - Web framework
- Mongoose - MongoDB ODM
- JWT - Authentication
- bcryptjs - Password hashing
- CORS - Cross-origin requests
- dotenv - Environment variables

### Frontend
- React - UI library
- React Router - Navigation
- Axios - HTTP client
- Context API - State management
- CSS3 - Styling

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/commerce
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend
No additional configuration needed. Uses `http://localhost:5000` as proxy.

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Future Enhancements

- Email verification for registration
- Password reset functionality
- User profile picture upload
- Address geolocation
- Order history
- Payment integration
- Email notifications
- Two-factor authentication

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
