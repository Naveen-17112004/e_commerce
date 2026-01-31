# Testing Guide

## Manual Testing Steps

### 1. Server Startup Verification

#### Test Backend Server
```bash
# Start backend
cd backend
npm run dev

# Expected output:
# MongoDB Connected: localhost
# Server running on port 5000
```

#### Test Frontend Server
```bash
# Start frontend (new terminal)
cd frontend
npm start

# Expected output:
# Compiled successfully!
# You can now view commerce-frontend in the browser.
# Local: http://localhost:3000
```

#### Test API Health
```bash
curl http://localhost:5000/api/health
# Expected response:
# {"success":true,"message":"Server is running"}
```

---

### 2. Registration Flow Testing

#### Test 1: Successful Registration
1. Navigate to `http://localhost:3000/register`
2. Fill form:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
   - Phone: `9876543210`
3. Click "Register"
4. Expected: Redirect to Dashboard with user info displayed

#### Test 2: Duplicate Email Registration
1. Navigate to `http://localhost:3000/register`
2. Use same email as previously registered user
3. Click "Register"
4. Expected: Error message "User already exists with that email"

#### Test 3: Missing Required Fields
1. Navigate to `http://localhost:3000/register`
2. Leave name field empty
3. Click "Register"
4. Expected: HTML5 validation error

#### Test 4: Invalid Email Format
1. Navigate to `http://localhost:3000/register`
2. Enter email: `invalid.email`
3. Click "Register"
4. Expected: HTML5 validation error "Please include an '@' in the email address"

---

### 3. Login Flow Testing

#### Test 1: Successful Login
1. Navigate to `http://localhost:3000/login`
2. Enter registered email and password
3. Click "Login"
4. Expected: Redirect to Dashboard, user name displayed

#### Test 2: Incorrect Password
1. Navigate to `http://localhost:3000/login`
2. Enter correct email, wrong password
3. Click "Login"
4. Expected: Error message "Invalid credentials"

#### Test 3: Non-existent User
1. Navigate to `http://localhost:3000/login`
2. Enter non-registered email
3. Click "Login"
4. Expected: Error message "Invalid credentials"

#### Test 4: Missing Credentials
1. Navigate to `http://localhost:3000/login`
2. Leave email or password empty
3. Click "Login"
4. Expected: HTML5 validation error

---

### 4. Dashboard Testing

#### Test 1: Access Without Login
1. Navigate directly to `http://localhost:3000/dashboard`
2. Expected: Redirect to login page

#### Test 2: Dashboard Loads After Login
1. Login with valid credentials
2. Verify dashboard shows:
   - User name
   - User email
   - User role
   - User creation date

#### Test 3: Check localStorage Token
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Expected: `token` key present with JWT value
4. Format: `eyJ...` (JWT token)

---

### 5. Address Management Testing

#### Test 1: Add Single Address
1. Login to dashboard
2. Click "+ Add Address"
3. Fill form:
   - Type: Home
   - Name: John Doe
   - Phone: 9876543210
   - Street: 123 Main St, Apt 4B
   - City: New York
   - State: NY
   - Pin: 100001
   - Country: USA
4. Click "Add Address"
5. Expected: Address appears in list, success message shown

#### Test 2: Add Multiple Addresses
1. Repeat Test 1 with different details:
   - 2nd address with type: Office
   - 3rd address with type: Other
2. Expected: All 3 addresses display in dashboard
3. Counter shows: "My Addresses (3)"

#### Test 3: Invalid Phone Number
1. Click "+ Add Address"
2. Enter phone with less than 10 digits
3. Click "Add Address"
4. Expected: Validation error message

#### Test 4: Invalid Pin Code
1. Click "+ Add Address"
2. Enter pin code with less than 6 digits
3. Click "Add Address"
4. Expected: Validation error message

#### Test 5: Edit Address
1. Add an address
2. Click "Edit" button on address card
3. Change city from "New York" to "Los Angeles"
4. Click "Update Address"
5. Expected: Address updated in list, success message shown

#### Test 6: Delete Address
1. Click "Delete" on any address
2. Confirm deletion
3. Expected: Address removed from list, success message shown
4. Counter decrements

#### Test 7: Set Default Address
1. Add first address with "Set as default" unchecked
2. Add second address with "Set as default" checked
3. Expected: Only second address shows "Default" badge

---

### 6. Logout Testing

#### Test 1: Logout Functionality
1. Click user name in navbar
2. Click "Logout"
3. Expected: Redirect to login page

#### Test 2: Token Removal After Logout
1. Logout
2. Open DevTools → Application → Local Storage
3. Expected: `token` key is gone

#### Test 3: Cannot Access Dashboard After Logout
1. Logout
2. Try to navigate to `/dashboard`
3. Expected: Redirect to `/login`

---

### 7. Authorization Testing

#### Test 1: Role-Based Access (User)
1. Login as regular user
2. Try to access `/api/users` (admin only)
3. Expected: 403 Forbidden error (in Postman)

#### Test 2: Role-Based Access (Admin)
1. (If admin account exists) Login as admin
2. Access `/api/users`
3. Expected: List of all users

---

### 8. API Testing with Postman/REST Client

#### Test Registration via API
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "phone": "9876543210"
}

Expected Response (201):
{
  "success": true,
  "token": "eyJ...",
  "user": {
    "id": "65a...",
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "role": "user"
  }
}
```

#### Test Login via API
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}

Expected Response (200):
{
  "success": true,
  "token": "eyJ...",
  "user": { ... }
}
```

#### Test Protected Endpoint
```
GET http://localhost:5000/api/auth/me
Authorization: Bearer <your_jwt_token>

Expected Response (200):
{
  "success": true,
  "user": {
    "id": "65a...",
    "name": "Test User",
    "email": "test@example.com",
    ...
    "addresses": [ ... ]
  }
}
```

#### Test Create Address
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

Expected Response (201):
{
  "success": true,
  "address": {
    "_id": "65a...",
    "user": "65a...",
    "addressType": "home",
    ...
  }
}
```

---

### 9. Database Testing

#### Check Users Collection
```javascript
// In MongoDB shell
use commerce
db.users.find().pretty()

// Expected: See all users registered
```

#### Check Addresses Collection
```javascript
db.addresses.find().pretty()

// Expected: See all addresses added
```

#### Check Address-User Relationship
```javascript
// User with addresses
db.users.findOne({ email: "test@example.com" })

// Expected: addresses array contains address IDs
{
  _id: ObjectId(...),
  name: "Test User",
  email: "test@example.com",
  addresses: [
    ObjectId(...),
    ObjectId(...)
  ]
}
```

---

### 10. Browser Storage Testing

#### Check Token Storage
```javascript
// In DevTools Console
localStorage.getItem('token')
// Expected: JWT token string

localStorage.getItem('token').split('.').length
// Expected: 3 (header.payload.signature)
```

#### Check Token Expiration
```javascript
// Decode token (in Console)
const token = localStorage.getItem('token')
const parts = token.split('.')
const payload = JSON.parse(atob(parts[1]))
console.log(new Date(payload.exp * 1000))
// Expected: Current date + 7 days
```

---

## Automated Testing Checklist

### Registration Tests
- [ ] Valid registration creates user and returns token
- [ ] Duplicate email rejected
- [ ] Missing fields rejected
- [ ] Invalid email format rejected
- [ ] Token stored in localStorage
- [ ] Redirect to dashboard after registration

### Login Tests
- [ ] Valid login returns token
- [ ] Invalid password rejected
- [ ] Non-existent user rejected
- [ ] Missing fields rejected
- [ ] Token stored in localStorage
- [ ] Redirect to dashboard after login

### Dashboard Tests
- [ ] Protected route redirects to login if not authenticated
- [ ] User info displays correctly
- [ ] Can navigate to dashboard after login
- [ ] Logout clears token and redirects to login

### Address Tests
- [ ] Can create address with valid data
- [ ] Can create multiple addresses
- [ ] Invalid phone rejected (not 10 digits)
- [ ] Invalid pin code rejected (not 6 digits)
- [ ] Can edit address
- [ ] Can delete address
- [ ] Default address marked with badge
- [ ] Address counter updates correctly
- [ ] Addresses display in formatted card layout

### Authorization Tests
- [ ] Protected routes blocked without token
- [ ] Invalid token rejected
- [ ] Expired token triggers re-login
- [ ] User can only access their own addresses

### UI/UX Tests
- [ ] Form validation messages clear
- [ ] Success messages display after actions
- [ ] Error messages are helpful
- [ ] Loading states show (during submission)
- [ ] Responsive design on mobile
- [ ] Navigation works correctly
- [ ] Logout button visible in navbar

---

## Test Data

### Sample User Accounts

**User Account:**
```
Email: user@example.com
Password: password123
Name: Regular User
Phone: 9876543210
Role: user
```

**Admin Account:**
```
Email: admin@example.com
Password: admin123
Name: Admin User
Phone: 9876543211
Role: admin
```

### Sample Address Data

**Home Address:**
```
Type: home
Name: John Doe
Phone: 9876543210
Street: 123 Main Street, Apt 4B
City: New York
State: NY
Pin Code: 100001
Country: USA
```

**Office Address:**
```
Type: office
Name: John Doe
Phone: 9876543210
Street: 456 Business Park, Suite 200
City: New York
State: NY
Pin Code: 100002
Country: USA
```

---

## Performance Testing

### Load Testing
- Test with 100+ addresses per user
- Monitor response time
- Check database query performance
- Monitor memory usage

### Response Time Targets
- Registration: < 1 second
- Login: < 1 second
- Dashboard load: < 2 seconds
- Add address: < 1 second
- Fetch addresses: < 1 second

---

## Test Results Template

```
Date: [Date]
Tester: [Name]
Environment: Development

Test Case: [Test Name]
Status: PASS / FAIL
Notes: [Any observations]

Test Coverage: X%
Issues Found: [Number]
Critical Issues: [Number]
Major Issues: [Number]

Conclusion: [Overall assessment]
```

---

## Continuous Testing

Run tests before deployment:
1. Backend functional tests
2. Frontend component tests
3. Integration tests
4. Manual testing checklist
5. Performance benchmarks
6. Security checks
