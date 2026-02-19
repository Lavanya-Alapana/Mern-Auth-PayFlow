# PayAuth - Backend API

Backend API for authentication and payment processing with clean architecture.

## Project Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   │   └── database.js  # MongoDB connection
│   ├── controllers/     # Request handlers
│   │   ├── authController.js    # Auth logic
│   │   ├── userController.js    # User operations
│   │   └── paymentController.js # Payment processing
│   ├── middlewares/     # Custom middleware
│   │   ├── auth.js      # JWT authentication
│   │   └── errorHandler.js # Error handling
│   ├── models/          # Database models
│   │   ├── User.js      # User schema
│   │   └── Payment.js   # Payment schema
│   ├── routes/          # API routes
│   │   ├── auth.js      # Auth routes
│   │   ├── user.js      # User routes
│   │   └── payment.js   # Payment routes
│   ├── services/        # Business logic
│   │   ├── authService.js
│   │   └── userService.js
│   ├── utils/           # Helper functions
│   │   ├── bcrypt.js    # Password hashing
│   │   ├── jwt.js       # Token generation
│   │   └── validator.js # Input validation
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env                 # Environment variables
└── package.json
```

## Features

- Clean architecture with separation of concerns
- User registration with password hashing (bcrypt)
- User login with JWT authentication
- Protected routes with authentication middleware
- Payment order creation and verification
- Payment history tracking
- Centralized error handling
- Service layer for business logic
- Utility functions for reusability

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/payauth
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running locally or update the MONGODB_URI to your MongoDB Atlas connection string.

### 4. Start the server

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- Body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```
- Response:
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
- **POST** `/api/auth/login`
- Body:
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```
- Response:
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### User (Protected Routes)

#### Get User Profile
- **GET** `/api/users/profile`
- Headers: `Authorization: Bearer <token>`
- Response:
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Payment (Protected Routes)

#### Create Payment Order
- **POST** `/api/payment/create-order`
- Headers: `Authorization: Bearer <token>`
- Body:
```json
{
  "amount": 599,
  "plan": "Pro"
}
```
- Response:
```json
{
  "orderId": "order_123456",
  "amount": 599,
  "currency": "INR"
}
```

#### Verify Payment
- **POST** `/api/payment/verify`
- Headers: `Authorization: Bearer <token>`
- Body:
```json
{
  "orderId": "order_123456",
  "paymentId": "pay_789012",
  "signature": "signature_hash"
}
```
- Response:
```json
{
  "message": "Payment verified successfully",
  "payment": {
    "orderId": "order_123456",
    "status": "success"
  }
}
```

#### Get Payment History
- **GET** `/api/payment/history`
- Headers: `Authorization: Bearer <token>`
- Response:
```json
[
  {
    "orderId": "order_123456",
    "amount": 599,
    "plan": "Pro",
    "status": "success",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Get Payment Details
- **GET** `/api/payment/:orderId`
- Headers: `Authorization: Bearer <token>`
- Response:
```json
{
  "orderId": "order_123456",
  "amount": 599,
  "plan": "Pro",
  "status": "success",
  "paymentId": "pay_789012",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Technologies

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **nodemon** - Development auto-reload

## Architecture

### Controllers
Handle HTTP requests and responses. Validate input and call appropriate services.

### Services
Contain business logic and data operations. Interact with models and perform complex operations.

### Models
Define database schemas using Mongoose. Include validation rules and methods.

### Middlewares
Process requests before reaching controllers. Handle authentication, error handling, etc.

### Utils
Reusable helper functions for common operations like hashing, token generation, validation.

### Routes
Define API endpoints and connect them to controllers.

### Config
Application configuration including database connection.

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Protected routes requiring valid tokens
- Input validation and sanitization
- CORS configuration
- Environment variable protection
- Error handling without exposing sensitive data

## Error Handling

Centralized error handling middleware catches all errors and returns consistent error responses:

```json
{
  "message": "Error description",
  "error": "Error details (only in development)"
}
```

## Database Models

### User Model
- name (String, required)
- email (String, required, unique)
- password (String, required, hashed)
- createdAt (Date)
- updatedAt (Date)

### Payment Model
- userId (ObjectId, ref: User)
- orderId (String, unique)
- paymentId (String)
- amount (Number)
- currency (String, default: INR)
- plan (String)
- status (String: pending/success/failed)
- signature (String)
- createdAt (Date)
- updatedAt (Date)

## Development

### Running Tests
```bash
npm test
```

### Code Linting
```bash
npm run lint
```

## Production Deployment

1. Set `NODE_ENV=production` in environment variables
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas or production database
4. Enable HTTPS
5. Set up proper CORS origins
6. Implement rate limiting
7. Add request logging
8. Set up monitoring and alerts

## Notes

- This is a mock Razorpay implementation for demonstration
- For production, integrate real Razorpay SDK and API keys
- Implement webhook handlers for async payment updates
- Add payment refund functionality
- Implement subscription management
