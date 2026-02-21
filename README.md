# Backend Authentication Service

A professional Node.js/Express backend service with authentication functionality.

## Features

- User authentication (register, login, logout)
- JWT token-based authorization
- Password hashing with bcrypt
- Rate limiting
- Security headers with Helmet
- CORS support
- MongoDB integration
- Professional error handling
- Input validation
- RESTful API design

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── userController.js    # User management logic
├── middleware/
│   └── auth.js              # Authentication middleware
├── models/
│   └── User.js              # User model
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   └── userRoutes.js        # User routes
├── services/
│   ├── authService.js       # Authentication business logic
│   └── userService.js       # User business logic
├── tests/
│   └── api.test.js          # API tests
├── .env                     # Environment variables
├── .gitignore               # Git ignore rules
├── app.js                   # Express app configuration
├── package.json             # Dependencies and scripts
└── server.js                # Server entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:
   Copy `.env` file and update the values according to your setup.

3. Start MongoDB service (if running locally)

4. Run the application:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

### Testing

Run the test suite:

```bash
npm test
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Users

- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (admin only)

### Health Check

- `GET /api/health` - Server health status

## Environment Variables

```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=30d
CORS_ORIGIN=http://localhost:3000
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting (100 requests per 15 minutes)
- Security headers with Helmet
- CORS configuration
- Input validation
- Error handling

## License

MIT
