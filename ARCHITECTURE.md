# System Architecture

## Application Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                        │
│                    http://localhost:3000                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐      ┌──────────────┐      ┌─────────────┐  │
│  │    Home      │      │    Login     │      │  Register   │  │
│  │    Page      │      │    Page      │      │    Page     │  │
│  └──────────────┘      └──────────────┘      └─────────────┘  │
│         │                    │                     │           │
│         └────────────────────┴─────────────────────┘           │
│                        │                                       │
│                        v                                       │
│              ┌──────────────────┐                              │
│              │  Auth Context    │                              │
│              │ (State Manager)  │                              │
│              └──────────────────┘                              │
│                        │                                       │
│                        v                                       │
│              ┌──────────────────┐                              │
│              │   Dashboard      │                              │
│              │ (Protected Route)│                              │
│              └──────────────────┘                              │
│                        │                                       │
│         ┌──────────────┴──────────────┐                        │
│         v                             v                        │
│   ┌─────────────┐          ┌─────────────────┐               │
│   │ User Info   │          │ Address Manager │               │
│   │             │          │ (Add/Edit/Del)  │               │
│   └─────────────┘          └─────────────────┘               │
│                                                                 │
└─────────────────┬──────────────────────────────────────────────┘
                  │
         ┌────────┴────────┐
         │ API Requests    │
         │ (Axios with JWT)│
         └────────┬────────┘
                  │
        HTTP/HTTPS│ Bearer Token
                  │
┌─────────────────v──────────────────────────────────────────────┐
│                      BACKEND (Express)                         │
│                   http://localhost:5000                        │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │              API Routes & Middleware                     │ │
│  ├──────────────────────────────────────────────────────────┤ │
│  │                                                          │ │
│  │  /api/auth/          POST    register                    │ │
│  │  /api/auth/          POST    login                       │ │
│  │  /api/auth/me        GET     getCurrentUser (Protected)  │ │
│  │                                                          │ │
│  │  /api/users/         GET     getAllUsers (Admin)         │ │
│  │  /api/users/:id      GET     getUser                     │ │
│  │  /api/users/:id      PUT     updateUser                  │ │
│  │  /api/users/:id      DELETE  deleteUser (Admin)          │ │
│  │  /api/users/:id/     GET     getDashboard               │ │
│  │    dashboard                                             │ │
│  │                                                          │ │
│  │  /api/addresses/     POST    createAddress              │ │
│  │  /api/addresses/     GET     getAddresses               │ │
│  │  /api/addresses/:id  GET     getAddress                 │ │
│  │  /api/addresses/:id  PUT     updateAddress              │ │
│  │  /api/addresses/:id  DELETE  deleteAddress              │ │
│  │                                                          │ │
│  └──────────────────────────────────────────────────────────┘ │
│           │              │              │                     │
│           v              v              v                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Auth       │  │    User      │  │   Address    │       │
│  │ Controllers  │  │ Controllers  │  │ Controllers  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│           │              │              │                     │
│           └──────────────┼──────────────┘                     │
│                          v                                     │
│              ┌────────────────────────┐                        │
│              │  Auth Middleware       │                        │
│              │  - protect()           │                        │
│              │  - authorize()         │                        │
│              │  - JWT verification   │                        │
│              └────────────────────────┘                        │
│                          │                                     │
│                          v                                     │
│           ┌──────────────────────────┐                        │
│           │      Mongoose ORM        │                        │
│           │  (Data Validation)       │                        │
│           └──────────────────────────┘                        │
│                          │                                     │
│                          v                                     │
│              ┌────────────────────────┐                        │
│              │     Database Models    │                        │
│              │  - User Schema         │                        │
│              │  - Address Schema      │                        │
│              └────────────────────────┘                        │
│                                                                │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         v
          ┌──────────────────────────────┐
          │    MongoDB Database          │
          │   (mongodb://localhost:27017)│
          │                              │
          │  Collections:                │
          │  - users                     │
          │  - addresses                 │
          └──────────────────────────────┘
```

## User Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                   START                                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     v
        ┌────────────────────────┐
        │ User visits website    │
        │ (Home Page)            │
        └────────────┬───────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        v                         v
┌──────────────┐        ┌──────────────┐
│   Register   │        │    Login     │
│   (New User) │        │ (Existing)   │
└──────┬───────┘        └──────┬───────┘
       │                       │
       v                       v
┌─────────────────────────────────────┐
│  Submit Credentials to Backend      │
│  (POST /api/auth/register or login) │
└────────────────┬────────────────────┘
                 │
       ┌─────────┴─────────┐
       │                   │
       v                   v
  ┌────────┐          ┌──────────┐
  │ Success│          │  Error   │
  └────┬───┘          └──────────┘
       │
       v
┌─────────────────────────────────┐
│  Receive JWT Token              │
│  Store in localStorage          │
│  Set Authorization Header       │
└────────────────┬────────────────┘
                 │
                 v
┌─────────────────────────────────┐
│  Redirect to Dashboard          │
│  (Protected Route)              │
└────────────────┬────────────────┘
                 │
                 v
┌─────────────────────────────────┐
│  Dashboard Loaded               │
│  - Show User Info               │
│  - Display Addresses            │
└────────────────┬────────────────┘
                 │
    ┌────────────┴────────────────────┐
    │                                 │
    v                                 v
┌──────────────────┐        ┌─────────────────┐
│  Add Address     │        │  Edit/Delete    │
│  - Form Fields   │        │  - Click Button │
│  - Validation    │        │  - Update/Delete│
└────────┬─────────┘        └────────┬────────┘
         │                           │
         └───────────┬───────────────┘
                     │
                     v
        ┌────────────────────────┐
        │ Send to Backend API    │
        │ POST/PUT/DELETE        │
        └────────┬───────────────┘
                 │
                 v
        ┌────────────────────────┐
        │ Update Database        │
        │ (MongoDB)              │
        └────────┬───────────────┘
                 │
                 v
        ┌────────────────────────┐
        │ Return Response        │
        │ with updated data      │
        └────────┬───────────────┘
                 │
                 v
        ┌────────────────────────┐
        │ Refresh Dashboard UI   │
        │ Show Success Message   │
        └────────┬───────────────┘
                 │
                 v
        ┌────────────────────────┐
        │ User Clicks Logout     │
        │ (or token expires)     │
        └────────┬───────────────┘
                 │
                 v
        ┌────────────────────────┐
        │ Clear Token            │
        │ Remove localStorage    │
        │ Redirect to Login      │
        └──────────────┬─────────┘
                       │
                       v
                    ┌─────┐
                    │ END │
                    └─────┘
```

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                  Registration Flow                           │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Frontend: Register Form                                    │
│      ↓                                                      │
│  Input Validation (Client-side)                            │
│      ↓                                                      │
│  axios.post('/api/auth/register', userData)                │
│      ↓ (Network Request)                                   │
│  Backend: authController.register()                        │
│      ↓                                                      │
│  Validate Input (Server-side)                              │
│      ↓                                                      │
│  Check if email exists in DB                               │
│      ↓                                                      │
│  Hash Password (bcryptjs)                                  │
│      ↓                                                      │
│  Create User in MongoDB                                    │
│      ↓                                                      │
│  Generate JWT Token (7 days expiry)                        │
│      ↓                                                      │
│  Return Token + User Info                                  │
│      ↓ (HTTP 201)                                          │
│  Frontend: Save Token in localStorage                      │
│      ↓                                                      │
│  Update AuthContext                                        │
│      ↓                                                      │
│  Redirect to Dashboard                                     │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│              Address Management Flow                         │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Frontend: Dashboard Form                                   │
│      ↓                                                      │
│  User fills address details                                │
│      ↓                                                      │
│  axios.post('/api/addresses', addressData, {               │
│    headers: { Authorization: 'Bearer token' }              │
│  })                                                         │
│      ↓                                                      │
│  Backend: Middleware - protect()                           │
│      ↓                                                      │
│  Verify JWT Token                                          │
│      ↓                                                      │
│  Extract User ID from Token                                │
│      ↓                                                      │
│  addressController.createAddress()                         │
│      ↓                                                      │
│  Validate Address Data                                     │
│      ↓                                                      │
│  Create Address Document in MongoDB                        │
│      ↓                                                      │
│  Add Address ID to User's addresses array                  │
│      ↓                                                      │
│  Return Created Address                                    │
│      ↓                                                      │
│  Frontend: Update addresses list in state                  │
│      ↓                                                      │
│  Display new address in Dashboard                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│             JWT Authentication Flow                          │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  User Logs In                                              │
│      ↓                                                      │
│  Backend generates JWT token:                              │
│  jwt.sign({ id: user._id }, JWT_SECRET, {                │
│    expiresIn: '7d'                                         │
│  })                                                         │
│      ↓                                                      │
│  Token sent to Frontend                                    │
│  Format: Header.Payload.Signature                          │
│      ↓                                                      │
│  Frontend stores token in localStorage                     │
│      ↓                                                      │
│  For each protected API request:                           │
│  Authorization: Bearer <token>                             │
│      ↓                                                      │
│  Backend middleware: protect()                             │
│      ↓                                                      │
│  Verify token signature with JWT_SECRET                    │
│      ↓                                                      │
│  Check token expiration (7 days)                           │
│      ↓                                                      │
│  Extract user ID from decoded token                        │
│      ↓                                                      │
│  Fetch user from database                                  │
│      ↓                                                      │
│  Attach user to req.user                                   │
│      ↓                                                      │
│  Proceed to route handler                                  │
│      ↓                                                      │
│  Token expires or user logs out:                           │
│  Clear localStorage & logout                               │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Database Schema Relationship

```
┌─────────────────────────────┐
│         User Collection     │
├─────────────────────────────┤
│ _id: ObjectId (Primary)     │
│ name: String                │
│ email: String (Unique)      │
│ password: String (Hashed)   │
│ phone: String               │
│ role: String (user/admin)   │
│ isActive: Boolean           │
│ addresses: [ObjectId]  ──────────┐
│ createdAt: Date             │     │
│ updatedAt: Date             │     │
└─────────────────────────────┘     │
                                    │
                  ┌─────────────────┘
                  │
                  │ One-to-Many
                  │ Relationship
                  │
                  v
        ┌──────────────────────────┐
        │  Address Collection      │
        ├──────────────────────────┤
        │ _id: ObjectId (Primary)  │
        │ user: ObjectId (FK)      │
        │ addressType: String      │
        │ fullName: String         │
        │ phone: String            │
        │ street: String           │
        │ city: String             │
        │ state: String            │
        │ pinCode: String          │
        │ country: String          │
        │ isDefault: Boolean       │
        │ createdAt: Date          │
        │ updatedAt: Date          │
        └──────────────────────────┘

One User → Many Addresses
Each Address belongs to One User
```

This architecture provides a complete, scalable MERN stack application with proper separation of concerns, secure authentication, and role-based access control.
