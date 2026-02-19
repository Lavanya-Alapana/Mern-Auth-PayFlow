# PayAuth - Client Application

Modern React frontend application with authentication, payment integration, and real-time validation.

## Features

- Modern landing page with clean design
- User Authentication (Login/Register)
- Real-time form validation with visual feedback
- Password strength indicator
- Protected Routes
- User Dashboard with payment integration
- Responsive Design with Tailwind CSS
- Razorpay payment integration
- Payment history tracking

## Tech Stack

- React 19
- React Router DOM v6
- Axios for API calls
- Tailwind CSS for styling
- Vite for build tooling

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the client directory:

```env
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
│   │   ├── Header.jsx             # Navigation header
│   │   ├── Footer.jsx             # Footer component
│   │   └── ProtectedRoute.jsx    # Route protection
│   ├── pages/
│   │   ├── Home.jsx               # Landing page
│   │   ├── Login.jsx              # Login with validation
│   │   ├── Register.jsx           # Registration with validation
│   │   └── User.jsx               # User dashboard with payments
│   ├── utils/
│   │   ├── api.js                 # Axios instance with interceptors
│   │   └── validation.js          # Form validation utilities
│   ├── App.jsx                    # Main app with routing
│   ├── App.css                    # Custom styles
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Tailwind imports
└── package.json
```

## Available Routes

- `/` - Home/Landing page
- `/login` - User login
- `/register` - User registration
- `/user` - User dashboard (protected)

## Features in Detail

### Landing Page
- Clean, professional design
- Feature showcase cards
- Call-to-action sections
- Responsive layout

### Authentication Pages
- Split-screen design (form + info panel)
- Real-time validation
- Email format validation with regex
- Password strength indicator
- Visual feedback for errors
- Loading states

### User Dashboard
- Profile information display
- Three subscription tiers (Basic, Pro, Enterprise)
- Razorpay payment integration
- Payment history table
- Responsive cards layout

### Form Validation
- Email: Valid email format (user@example.com)
- Password: 
  - Minimum 8 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter
  - At least 1 number
- Name: Minimum 2 characters
- Password confirmation matching

## API Integration

The app connects to the backend API with the following endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User
- `GET /api/users/profile` - Get user profile (requires auth)

### Payment
- `POST /api/payment/create-order` - Create payment order
- `POST /api/payment/verify` - Verify payment
- `GET /api/payment/history` - Get payment history

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Styling

The application uses Tailwind CSS with a clean, professional color scheme:
- Primary: Blue (#2563eb)
- Background: White
- Text: Gray shades
- Accents: Purple, Green, Orange for features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
