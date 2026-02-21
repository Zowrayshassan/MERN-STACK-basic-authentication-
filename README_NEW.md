# Authentication Backend API

A professional Node.js authentication system with JWT tokens and cookie-based authentication.

## 🚀 Features

- **User Registration & Login** with secure password hashing
- **JWT Authentication** with HTTP-only cookies
- **Input Validation** and sanitization
- **Rate Limiting** for security
- **CORS** support for cross-origin requests
- **Error Handling** middleware
- **Security Headers** with Helmet
- **Professional API structure** ready for production

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── userController.js    # User management
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── validation.js        # Input validation
├── models/
│   └── User.js              # User schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── userRoutes.js        # User endpoints
├── services/
│   └── authService.js       # Business logic
├── .env                     # Environment variables
├── app.js                   # Express configuration
└── server.js                # Server entry point
```

## 🛠 Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd backend-auth
```

2. **Install dependencies**

```bash
npm install
```

3. **Environment Setup**
   Create a `.env` file:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your_jwt_secret_here
CORS_ORIGIN=http://localhost:3000
```

4. **Start the server**

```bash
# Development
npm run dev

# Production
npm start
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint                 | Description       | Protected |
| ------ | ------------------------ | ----------------- | --------- |
| POST   | `/api/auth/registerUser` | Register new user | No        |
| POST   | `/api/auth/loginUser`    | Login user        | No        |
| GET    | `/api/auth/profile`      | Get user profile  | Yes       |
| POST   | `/api/auth/logout`       | Logout user       | Yes       |

### Testing

| Method | Endpoint      | Description          | Protected |
| ------ | ------------- | -------------------- | --------- |
| GET    | `/api/health` | Health check         | No        |
| POST   | `/api/post`   | Test protected route | Yes       |

## 🔐 Authentication Flow

1. **Register/Login** → Server sets JWT in HTTP-only cookie
2. **Protected Routes** → Middleware checks cookie for valid JWT
3. **Logout** → Server clears the cookie

## 🛡️ Security Features

- **Password Hashing** with bcrypt
- **JWT Tokens** stored in HTTP-only cookies
- **Rate Limiting** (100 requests per 15 minutes)
- **Input Validation** and sanitization
- **CORS Protection**
- **Security Headers** with Helmet
- **Error Handling** without exposing sensitive data

## 📝 Usage Examples

### Register User

```javascript
POST /api/auth/registerUser
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login User

```javascript
POST /api/auth/loginUser
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Access Protected Route

```javascript
GET / api / auth / profile;
// Cookie: token=jwt_token_here
```

## 🚀 Production Ready

This authentication system includes:

- ✅ Security best practices
- ✅ Error handling
- ✅ Input validation
- ✅ Rate limiting
- ✅ Professional structure
- ✅ Environment configuration
- ✅ CORS support

Perfect for uploading to GitHub and using in production applications!

## 📄 License

MIT License - feel free to use in your projects.
