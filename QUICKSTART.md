# Quick Start Guide

## Prerequisites
- Node.js installed (v14+)
- MongoDB running locally or MongoDB Atlas connection string

## Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Update .env with your MongoDB URI
# Default: MONGODB_URI=mongodb://localhost:27017/commerce

# Start backend server
npm run dev
```

Backend will run on: http://localhost:5000

## Step 2: Frontend Setup

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend will run on: http://localhost:3000

## Testing the Application

### 1. Register a New User
- Go to http://localhost:3000/register
- Fill in: Name, Email, Password, Phone
- Click Register → Auto-redirect to Dashboard

### 2. Login
- Go to http://localhost:3000/login
- Use registered email and password
- Click Login → Auto-redirect to Dashboard

### 3. Manage Addresses
- Click "+ Add Address" on Dashboard
- Fill required fields:
  - Type: home/office/other
  - Full Name
  - Phone: 10 digits
  - Street Address
  - City, State
  - Pin Code: 6 digits
  - Country
- Click "Add Address"

### 4. Edit/Delete Addresses
- Click "Edit" to modify address
- Click "Delete" to remove address
- Confirm deletion

## API Testing

Use Postman or similar tool:

### Register
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Add Address (with JWT token)
```
POST http://localhost:5000/api/addresses
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "addressType": "home",
  "fullName": "John Doe",
  "phone": "9876543210",
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "pinCode": "100001",
  "country": "USA",
  "isDefault": true
}
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Or update MONGODB_URI in .env with Atlas connection string

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: `PORT=3001 npm start`

### CORS Error
- Ensure backend is running
- Check proxy in frontend/package.json is set to http://localhost:5000

### JWT Errors
- Check JWT_SECRET in .env is set
- Update token header format: `Authorization: Bearer <token>`

## File Structure Summary

```
commerce/
├── backend/          # Express + MongoDB
│   ├── server.js
│   ├── .env
│   └── [models, routes, controllers, middleware]
│
└── frontend/         # React + Axios
    ├── public/
    ├── src/
    └── [components, pages, context, styles]
```

## Features Checklist

- ✅ User Registration
- ✅ User Login/Logout
- ✅ JWT Authentication
- ✅ Role Management (User/Admin)
- ✅ Address Management (CRUD)
- ✅ User Dashboard
- ✅ Protected Routes
- ✅ Error Handling
- ✅ Responsive Design

## Environment Setup

### Development
- Backend: `NODE_ENV=development`
- Frontend: React dev server with hot reload
- Database: Local MongoDB or MongoDB Atlas

### For Production
1. Change `NODE_ENV=production` in backend .env
2. Update `MONGODB_URI` to production database
3. Update `JWT_SECRET` to a strong random key
4. Build React: `npm run build`
5. Deploy to hosting service

## Support
Refer to main README.md for detailed documentation
