# Troubleshooting Guide

## Common Issues and Solutions

### 1. MongoDB Connection Issues

#### Problem: "MongoServerError: connect ECONNREFUSED 127.0.0.1:27017"
**Solution:**
- Ensure MongoDB is running
- Start MongoDB:
  ```bash
  # Windows
  mongod
  
  # macOS (if installed via Homebrew)
  brew services start mongodb-community
  
  # Linux
  sudo systemctl start mongod
  ```
- If using MongoDB Atlas, update `.env`:
  ```env
  MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/commerce
  ```

#### Problem: "MongoError: Authentication failed"
**Solution:**
- Check MongoDB Atlas username and password
- Ensure IP is whitelisted (0.0.0.0/0 for development)
- Update connection string with correct credentials

---

### 2. Port Already in Use

#### Problem: "Error: listen EADDRINUSE :::5000"
**Solution:**
- Change port in `.env`:
  ```env
  PORT=5001
  ```
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # macOS/Linux
  lsof -i :5000
  kill -9 <PID>
  ```

#### Problem: "Something is already running on port 3000"
**Solution:**
- Use different port:
  ```bash
  PORT=3001 npm start
  ```
- Or kill the process occupying port 3000

---

### 3. CORS Errors

#### Problem: "Access to XMLHttpRequest... has been blocked by CORS policy"
**Solution:**
- Ensure backend CORS middleware is configured
- Check `server.js` has:
  ```javascript
  app.use(cors());
  ```
- Verify backend URL in frontend proxy (package.json):
  ```json
  "proxy": "http://localhost:5000"
  ```
- Restart both frontend and backend

#### Problem: "No 'Access-Control-Allow-Origin' header"
**Solution:**
- Backend CORS not enabled properly
- Add to `server.js`:
  ```javascript
  const cors = require('cors');
  app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
  }));
  ```

---

### 4. Authentication Issues

#### Problem: "Not authorized to access this route"
**Solution:**
- Token not being sent with request
- Check Authorization header format:
  ```
  Authorization: Bearer <token>
  ```
- Verify token exists in localStorage:
  ```javascript
  localStorage.getItem('token')
  ```
- Check JWT_SECRET matches in backend `.env`

#### Problem: "JWT token is invalid or expired"
**Solution:**
- Token may have expired (7 days default)
- Clear localStorage and login again:
  ```javascript
  localStorage.clear();
  ```
- Check JWT_SECRET in `.env` hasn't changed
- Verify token format in requests

#### Problem: "User not found" after login
**Solution:**
- Database connection issue
- Verify MongoDB is running
- Check user was created in DB:
  ```bash
  # Connect to MongoDB and check
  db.users.findOne({ email: "yourEmail@example.com" })
  ```

---

### 5. Form Submission Issues

#### Problem: "Form submission hangs/doesn't respond"
**Solution:**
- Check backend server is running
- Verify network tab in DevTools shows request
- Check console for JavaScript errors
- Restart backend server:
  ```bash
  cd backend
  npm run dev
  ```

#### Problem: "Invalid credentials" even with correct email/password
**Solution:**
- Ensure user is registered (no password validation during registration)
- Check password matches exactly (case-sensitive)
- Verify user record exists in MongoDB:
  ```bash
  db.users.findOne({ email: "yourEmail@example.com" })
  ```
- Clear browser cache and cookies

---

### 6. Address Management Issues

#### Problem: "Failed to fetch addresses" on Dashboard
**Solution:**
- Token not being sent with request
- Verify Authorization header in axios config
- Check backend `/api/addresses` endpoint is working
- Try in Postman with valid token

#### Problem: "You do not have permission to access this address"
**Solution:**
- Address belongs to different user
- Each user can only manage their own addresses
- Verify address was created by logged-in user

#### Problem: "Phone/Pin Code validation error"
**Solution:**
- Phone must be 10 digits: `9876543210`
- Pin Code must be 6 digits: `100001`
- No spaces or special characters allowed

---

### 7. Frontend Issues

#### Problem: "Cannot find module 'react'"
**Solution:**
- Dependencies not installed
- Run in frontend directory:
  ```bash
  npm install
  ```

#### Problem: "White blank page after login"
**Solution:**
- React Router issue or component error
- Check browser console for errors
- Verify Dashboard component exists
- Check routing in App.js is correct

#### Problem: "localStorage not working"
**Solution:**
- Ensure browser allows localStorage
- Check DevTools → Application → Local Storage
- Verify token key is 'token':
  ```javascript
  localStorage.getItem('token')
  ```

---

### 8. Build & Deployment Issues

#### Problem: "npm install fails"
**Solution:**
- Clear npm cache:
  ```bash
  npm cache clean --force
  ```
- Delete node_modules and package-lock.json:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

#### Problem: "React build fails"
**Solution:**
- Check for syntax errors in `.js` files
- Verify all imports are correct
- Run lint check:
  ```bash
  npm run build
  ```

#### Problem: "Cannot find 'dotenv' module"
**Solution:**
- dotenv not installed in backend
- Run in backend directory:
  ```bash
  npm install dotenv
  ```

---

### 9. Data Issues

#### Problem: "Addresses not showing in Dashboard"
**Solution:**
- Fetch addresses on component mount
- Check useEffect dependency array
- Verify API returns addresses:
  ```bash
  GET /api/addresses with Bearer token
  ```

#### Problem: "User info not updating after edit"
**Solution:**
- Page needs refresh after update
- Verify API returns updated user data
- Check state management updates properly
- Reload from `/api/auth/me` after update

---

### 10. Performance Issues

#### Problem: "Application is slow"
**Solution:**
- Check MongoDB indexes
- Use React DevTools Profiler
- Optimize re-renders
- Check network requests in DevTools

#### Problem: "Large response times"
**Solution:**
- Verify MongoDB connection is fast
- Check backend server logs
- Optimize database queries
- Add pagination for large datasets

---

## Testing Checklist

- [ ] Backend starts without errors: `npm run dev`
- [ ] Frontend starts without errors: `npm start`
- [ ] MongoDB is running and accessible
- [ ] Can register new user
- [ ] Can login with registered credentials
- [ ] Dashboard loads after login
- [ ] Can add address
- [ ] Can edit address
- [ ] Can delete address
- [ ] Can logout
- [ ] Cannot access dashboard without login
- [ ] Token is stored in localStorage after login
- [ ] Token is removed from localStorage after logout

## Debug Mode

### Backend Debugging

1. Add console.logs to track execution:
```javascript
console.log('Request received:', req.body);
console.log('User authenticated:', req.user);
```

2. Use MongoDB Compass to view data:
- Download from mongodb.com/products/compass
- Connect to localhost:27017
- View collections and documents

3. Check backend logs in terminal

### Frontend Debugging

1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for API requests
4. Verify localStorage:
   ```javascript
   console.log(localStorage.getItem('token'));
   ```
5. Use React DevTools extension

### API Debugging with Postman

1. Import `API_REQUESTS.rest` or create new requests
2. Set Authorization Bearer token
3. Test each endpoint
4. Check request/response headers
5. Verify response format

## Quick Fixes

### Clear Everything and Start Fresh
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Reset Database
```bash
# Connect to MongoDB
mongosh

# Select database
use commerce

# Drop collections
db.users.deleteMany({})
db.addresses.deleteMany({})

# Exit
exit
```

### Clear Browser Storage
```javascript
// In DevTools Console
localStorage.clear();
sessionStorage.clear();
```

## Getting Help

1. Check error messages carefully
2. Search error message online
3. Check console.log output
4. Review code in source files
5. Check MongoDB Compass for data
6. Use Postman to test API endpoints
7. Review logs in terminal windows

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [JWT Documentation](https://jwt.io/)
- [Mongoose Documentation](https://mongoosejs.com/)
