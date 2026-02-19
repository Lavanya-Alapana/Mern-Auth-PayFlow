# PayAuth - Authentication & Payment Platform

A full-stack MERN application with user authentication, real-time form validation, and Razorpay payment integration.

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or MongoDB Atlas URI)
- npm or yarn

### Installation & Setup

1. **Clone and Install**
```bash
# Clone the repository
git clone <repository-url>
cd payauth

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

2. **Configure Environment Variables**

Create `.env` file in `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/payauth
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```


3. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in MONGODB_URI
```

4. **Run the Application**

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Frontend runs on `http://localhost:5173`

5. **Access the Application**

Open browser and navigate to: `http://localhost:5173`

## Features

### Authentication
- User registration with validation
- Login with JWT tokens
- Protected routes
- Password hashing with bcrypt

### Form Validation
- **Email**: Valid format (user@example.com)
- **Password**: Min 8 chars, 1 uppercase, 1 lowercase, 1 number
- **Name**: Min 2 characters
- Real-time validation feedback
- Password strength indicator

### Payment Integration (Mock)
- Three subscription plans (Basic ₹299, Pro ₹599, Enterprise ₹999)
- Complete payment flow with backend API
- Payment history tracking
- Order creation and verification
- Database persistence

## Project Structure

```
payauth/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API & validation utilities
│   │   └── App.jsx        # Main app with routing
│   └── package.json
│
└── server/                # Node.js backend (Express)
    ├── src/
    │   ├── config/        # Database configuration
    │   ├── controllers/   # Request handlers
    │   ├── middlewares/   # Auth & error handling
    │   ├── models/        # MongoDB schemas
    │   ├── routes/        # API routes
    │   ├── services/      # Business logic
    │   ├── utils/         # Helper functions
    │   └── server.js      # Entry point
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### User (Protected)
- `GET /api/users/profile` - Get user profile

### Payment (Protected)
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify` - Verify payment
- `GET /api/payment/history` - Get payment history
- `GET /api/payment/:orderId` - Get payment details

## Testing the Application

1. **Register a new user**
   - Navigate to `/register`
   - Fill in name, email, password
   - Observe real-time validation

2. **Login**
   - Navigate to `/login`
   - Use registered credentials

3. **Test Payment Flow**
   - Go to user dashboard
   - Click "Subscribe" on any plan
   - Review payment modal
   - Click "Pay" to simulate payment
   - Check payment history table

## Technology Stack

**Frontend:**
- React 19
- React Router v6
- Axios
- Tailwind CSS
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- bcryptjs
- jsonwebtoken
- CORS

## Assumptions & Design Decisions

1. **Database**: MongoDB is used for data persistence. Ensure MongoDB is running before starting the server.

2. **Authentication**: JWT tokens are stored in localStorage. For production, consider HTTP-only cookies for better security.

3. **Payment Integration**: This is a MOCK implementation for demonstration. It includes:
   - Complete backend API structure
   - Database persistence
   - Full payment flow simulation
   - No real money transactions occur

4. **Validation Rules**:
   - Email must match standard format
   - Password requires 8+ characters with mixed case and numbers
   - All validation happens both client-side and server-side

5. **Security**:
   - Passwords hashed with bcrypt (10 salt rounds)
   - Protected routes require valid JWT tokens
   - CORS enabled for local development

6. **UI/UX**:
   - Clean, professional design
   - Real-time validation feedback
   - Responsive layout
   - Loading states for better UX

## Converting to Real Razorpay

To use real Razorpay integration:

1. Sign up at [razorpay.com](https://razorpay.com)
2. Get API keys (test/live)
3. Install Razorpay SDK: `npm install razorpay`
4. Update `paymentController.js` with real Razorpay API calls
5. Add Razorpay checkout script to frontend
6. Update environment variables with Razorpay keys

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env` file
- For Atlas, ensure IP whitelist is configured

**Port Already in Use:**
- Change PORT in server `.env` file

**CORS Errors:**
- Verify backend is running on port 5000

**Token Errors:**
- Clear localStorage and re-login
- Check JWT_SECRET is set in server `.env`

## Development Commands

**Backend:**
```bash
npm run dev    # Development with nodemon
npm start      # Production mode
```

**Frontend:**
```bash
npm run dev    # Development server
npm run build  # Production build
npm run preview # Preview production build
```

## Notes

- This is a demonstration project showcasing MERN stack capabilities
- Payment integration is mocked but follows real Razorpay flow
- All features are functional with backend API integration
- Database models and API endpoints are production-ready

## License

This project is for educational/demonstration purposes.

---

**Need Help?** Check that:
1. MongoDB is running
2. Both `.env` files are configured
3. Dependencies are installed (`npm install`)
4. Ports 5000 and 5173 are available
