# Client Application

Modern React frontend application with authentication and user management.

## Features

- User Authentication (Login/Register)
- Protected Routes
- User Dashboard
- Responsive Design with Tailwind CSS
- Axios for API calls
- React Router for navigation

## Tech Stack

- React 19
- React Router DOM
- Axios
- Tailwind CSS
- Vite

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the client directory:

```
VITE_API_URL=http://localhost:5000/api
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx    # Route protection component
│   ├── pages/
│   │   ├── Home.jsx               # Landing page
│   │   ├── Login.jsx              # Login page
│   │   ├── Register.jsx           # Registration page
│   │   └── User.jsx               # User dashboard
│   ├── utils/
│   │   └── api.js                 # Axios instance with interceptors
│   ├── App.jsx                    # Main app with routing
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind imports
└── package.json
```

## Available Routes

- `/` - Home/Landing page
- `/login` - User login
- `/register` - User registration
- `/user` - User dashboard (protected)

## API Integration

The app connects to the backend API at `http://localhost:5000/api` with the following endpoints:

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users/profile` - Get user profile (requires authentication)

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.
