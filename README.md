# MERN Stack Authentication & Razorpay Integration

A full-stack web application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring user authentication and mock Razorpay payment integration.

## 🚀 Features

### Authentication
- User registration with validation
- User login with JWT authentication
- Protected routes
- Secure password hashing with bcrypt
- Token-based session management

### Frontend
- Modern, responsive UI with Tailwind CSS
- Blue color theme throughout
- Split-screen layout (form left, image right) for login/register pages
- Form validation (email format, password strength)
- Loading states and error handling
- User dashboard with profile information

### Payment Integration
- Mock Razorpay payment button with backend API
- Three subscription tiers (Basic, Pro, Enterprise)
- Complete payment flow (create order → process → verify)
- Payment history tracking in database
- Razorpay branding and UI elements
- Secure payment endpoints with authentication

### Validation
- Email format validation (regex pattern)
- Password strength requirements:
  - Minimum 8 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter
  - At least 1 number
- Name length validation
- Password confirmation matching

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Environment Configuration

#### Backend (.env in server directory)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-auth
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

#### Frontend (.env in client directory)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd server
npm start
```

The backend will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
project-root/
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Landing page
│   │   │   ├── Login.jsx        # Login page with validation
│   │   │   ├── Register.jsx     # Registration page with validation
│   │   │   └── User.jsx         # User dashboard with Razorpay
│   │   ├── utils/
│   │   │   ├── api.js           # Axios configuration & payment API
│   │   │   └── validation.js    # Form validation utilities
│   │   ├── App.jsx              # Main app with routing
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Tailwind CSS
│   ├── package.json
│   └── vite.config.js
│
└── server/                      # Node.js backend
    ├── src/
    │   ├── config/
    │   │   └── database.js      # MongoDB connection
    │   ├── controllers/
    │   │   ├── authController.js
    │   │   ├── userController.js
    │   │   └── paymentController.js  # Payment logic
    │   ├── middlewares/
    │   │   ├── auth.js          # JWT verification
    │   │   └── errorHandler.js
    │   ├── models/
    │   │   ├── User.js          # User schema
    │   │   └── Payment.js       # Payment schema
    │   ├── routes/
    │   │   ├── auth.js
    │   │   ├── user.js
    │   │   └── payment.js       # Payment routes
    │   ├── services/
    │   │   ├── authService.js
    │   │   └── userService.js
    │   ├── utils/
    │   │   ├── bcrypt.js
    │   │   ├── jwt.js
    │   │   └── validator.js
    │   ├── app.js               # Express app setup
    │   └── server.js            # Server entry point
    └── package.json
```

## 🔑 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "Password123"
  }
  ```

### User

- `GET /api/users/profile` - Get user profile (requires authentication)
  - Headers: `Authorization: Bearer <token>`

### Payment

- `POST /api/payment/create-order` - Create payment order (requires authentication)
  ```json
  {
    "amount": 599,
    "plan": "Pro"
  }
  ```

- `POST /api/payment/verify` - Verify payment (requires authentication)
  ```json
  {
    "orderId": "mock_order_123",
    "paymentId": "mock_payment_456",
    "signature": "mock_signature_789"
  }
  ```

- `GET /api/payment/history` - Get payment history (requires authentication)
  - Headers: `Authorization: Bearer <token>`

- `GET /api/payment/:orderId` - Get payment details (requires authentication)
  - Headers: `Authorization: Bearer <token>`

## 🎨 Design Features

### Color Theme
- Primary: Blue (#2563eb, #3b82f6)
- Gradients: Blue shades for backgrounds
- Accent: White for contrast

### Layout
- **Login/Register Pages**: Split-screen design
  - Left: Form with validation
  - Right: Gradient background with features
- **User Dashboard**: 
  - Profile card with avatar
  - Account information
  - Razorpay payment cards with three tiers

### Validation UI
- Real-time error messages
- Field-level validation feedback
- Red borders for invalid inputs
- Helper text for password requirements

## 💳 Razorpay Integration

The application includes a **complete mock Razorpay integration** with backend API support:

### Features
- **Backend API**: Complete payment endpoints for order creation and verification
- **Database Persistence**: All payments stored in MongoDB
- **Payment History**: View all past transactions
- **Three Subscription Plans**: 
  - Basic (₹299/month): 5 Projects, Basic Support, 1GB Storage
  - Pro (₹599/month): Unlimited Projects, Priority Support, 10GB Storage
  - Enterprise (₹999/month): Everything in Pro, 24/7 Support, Unlimited Storage
- **Mock Payment Flow**: Simulates complete Razorpay checkout process
- **Secure**: All payment endpoints require authentication

### Payment Flow
1. User clicks "Subscribe" button
2. Frontend calls backend to create order
3. Backend generates order ID and saves to database
4. Mock Razorpay checkout simulated (2-second delay)
5. Payment verified on backend
6. Payment status updated in database
7. Payment history refreshed

### Implementation Details
See [RAZORPAY_IMPLEMENTATION.md](./RAZORPAY_IMPLEMENTATION.md) for complete documentation on:
- Architecture and components
- API endpoints
- Converting to real Razorpay integration
- Security considerations
- Testing guide

**Note**: This is a mock implementation for demonstration. For production:
1. Sign up at [Razorpay](https://razorpay.com/)
2. Get API keys (test/live)
3. Install Razorpay SDK: `npm install razorpay`
4. Update payment controller with real Razorpay API calls
5. Add Razorpay checkout script to frontend
6. Implement webhook handlers for payment status updates

## 🔒 Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens for authentication
- Protected API routes
- HTTP-only cookies (optional)
- Input validation and sanitization
- CORS configuration

## 🧪 Testing

### Manual Testing Checklist

#### Authentication
- [ ] User registration with valid data
- [ ] Registration validation (email format, password strength)
- [ ] User login with correct credentials
- [ ] Login validation errors
- [ ] Protected route access without token
- [ ] User dashboard loads correctly
- [ ] Logout functionality

#### Payment Integration
- [ ] Payment buttons visible on user dashboard
- [ ] Click "Subscribe" on Basic plan (₹299)
- [ ] Order created successfully (check console/network)
- [ ] Mock payment processes (2-second delay)
- [ ] Success message displayed
- [ ] Payment appears in history table
- [ ] Payment status shows "success"
- [ ] Repeat for Pro and Enterprise plans
- [ ] Payment history persists after page refresh

## 📝 Assumptions & Design Decisions

1. **Database**: MongoDB is used for user storage. Can be replaced with in-memory storage for testing.

2. **Authentication**: JWT tokens stored in localStorage (can be moved to HTTP-only cookies for better security).

3. **Validation**: 
   - Email: Standard regex pattern
   - Password: Minimum 8 characters with uppercase, lowercase, and number
   - Name: Minimum 2 characters

4. **Payment**: Mock implementation with backend API for demonstration. Real Razorpay integration requires:
   - Razorpay account and API keys
   - Backend order creation with Razorpay SDK
   - Razorpay checkout script in frontend
   - Payment verification with cryptographic signature
   - Webhook handlers for async payment updates
   - See RAZORPAY_IMPLEMENTATION.md for conversion guide

5. **Styling**: Tailwind CSS for rapid development and consistent design.

6. **Error Handling**: Centralized error handling middleware on backend.

## 🚧 Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Real Razorpay integration with live keys
- [ ] User profile editing
- [ ] Payment refunds
- [ ] Invoice generation (PDF)
- [ ] Email notifications for payments
- [ ] Admin dashboard
- [ ] Social authentication (Google, Facebook)
- [ ] Two-factor authentication
- [ ] Subscription management (cancel/upgrade)
- [ ] Payment analytics dashboard

## 🐛 Known Issues

- Mock payment doesn't create actual Razorpay transactions (by design)
- No email verification on registration
- Tokens don't expire (add refresh token mechanism)
- Payment history table not responsive on very small screens

## 📄 License

This project is for educational/assessment purposes.

## 👨‍💻 Developer

Created as part of a MERN Stack & Razorpay Integration assessment.

## 📞 Support

For questions or issues, please create an issue in the repository.
