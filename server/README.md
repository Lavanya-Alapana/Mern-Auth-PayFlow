# MERN Auth Backend

Backend API for user registration and login system with clean architecture.

## Project Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   │   └── database.js  # MongoDB connection
│   ├── controllers/     # Request handlers
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middlewares/     # Custom middleware
│   │   ├── auth.js      # JWT authentication
│   │   └── errorHandler.js
│   ├── models/          # Database models
│   │   └── User.js
│   ├── routes/          # API routes
│   │   ├── auth.js
│   │   └── user.js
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
- User registration with password hashing
- User login with JWT authentication
- Protected routes with authentication middleware
- Centralized error handling
- Service layer for business logic
- Utility functions for reusability

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-auth
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

3. Make sure MongoDB is running locally or update the MONGODB_URI.

4. Start the server:
```bash
npm run dev  # Development mode with nodemon
npm start    # Production mode
```

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- Body:
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```
- Response:
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "johndoe",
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
  "password": "password123"
}
```
- Response:
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

### User (Protected Routes)

#### Get User Profile
- **GET** `/api/user/profile`
- Headers: `Authorization: Bearer <token>`
- Response:
```json
{
  "id": "user_id",
  "username": "johndoe",
  "email": "john@example.com",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update User Profile
- **PUT** `/api/user/profile`
- Headers: `Authorization: Bearer <token>`
- Body:
```json
{
  "username": "newusername",
  "email": "newemail@example.com"
}
```

## Technologies

- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin resource sharing
- dotenv - Environment variables

## Architecture

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and data operations
- **Models**: Define database schemas
- **Middlewares**: Process requests before reaching controllers
- **Utils**: Reusable helper functions
- **Routes**: Define API endpoints
- **Config**: Application configuration
