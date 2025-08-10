# Game Haven API Server

A comprehensive Node.js/Express API server for the Game Haven e-commerce platform, built with MongoDB and modern authentication.

## 🚀 Features

- **User Management**: Complete CRUD operations for user accounts
- **Authentication**: JWT-based authentication with access and refresh tokens
- **Authorization**: Role-based access control (user/admin)
- **Password Security**: Bcrypt hashing with salt rounds
- **Validation**: Comprehensive input validation using Zod
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Database**: MongoDB with Mongoose ODM
- **CORS**: Configurable cross-origin resource sharing
- **Environment Configuration**: Support for environment variables

## 🛠️ Technologies

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Validation**: Zod
- **Password Hashing**: bcrypt
- **CORS**: cors middleware

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd VScode_workspace/iti_mern/react/gameHaven/server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Run the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## 📁 Project Structure

```
server/
├── controllers/           # Request handlers
│   ├── auth.controller.js    # Authentication logic
│   └── user.controller.js    # User CRUD operations
├── middleware/           # Custom middleware
│   └── auth.middleware.js    # Authentication & authorization
├── models/              # Database models
│   └── User.model.js        # User schema
├── routes/              # Route definitions
│   ├── auth.routes.js       # Authentication routes
│   ├── user.routes.js       # User routes
│   └── index.js            # Main router
├── services/            # Business logic
│   └── user.service.js      # User service layer
├── utils/               # Utilities
│   └── errorHandler.js      # Error handling utilities
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
├── index.js            # Main server file
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/gamehaven

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### Authentication Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "birthDate": "1995-01-15T00:00:00.000Z",
  "role": "user"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "64a7b8c9d1234567890abcde",
      "name": "John Doe",
      "email": "john@example.com",
      "birthDate": "1995-01-15T00:00:00.000Z",
      "role": "user",
      "createdAt": "2023-07-07T10:30:00.000Z",
      "updatedAt": "2023-07-07T10:30:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### Refresh Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <access_token>
```

#### Logout
```http
POST /auth/logout
Authorization: Bearer <access_token>
```

### User Endpoints

#### Create User (Admin Only)
```http
POST /users
Authorization: Bearer <admin_access_token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "SecurePass123!",
  "birthDate": "1992-03-20T00:00:00.000Z",
  "role": "user"
}
```

#### Get All Users (Admin Only)
```http
GET /users
Authorization: Bearer <admin_access_token>
```

#### Get User by ID (Admin Only)
```http
GET /users/:id
Authorization: Bearer <admin_access_token>
```

#### Get Current User Profile
```http
GET /users/profile
Authorization: Bearer <access_token>
```

#### Update User (Admin Only for any user, Users for own profile)
```http
PUT /users/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

#### Update Own Profile
```http
PUT /users/profile
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Updated Name"
}
```

#### Delete User (Admin Only for any user, Users for own profile)
```http
DELETE /users/:id
Authorization: Bearer <access_token>
```

#### Delete Own Profile
```http
DELETE /users/profile
Authorization: Bearer <access_token>
```

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Game Haven API is running",
  "timestamp": "2023-07-07T10:30:00.000Z"
}
```

## 🔒 Authentication & Authorization

### JWT Tokens
- **Access Token**: Short-lived (15 minutes), used for API requests
- **Refresh Token**: Long-lived (7 days), used to generate new access tokens

### Authorization Header
```
Authorization: Bearer <access_token>
```

### User Roles
- **user**: Regular user with basic permissions
- **admin**: Administrator with elevated permissions

## ✅ Validation Rules

### User Registration/Creation
- **Name**: 2-50 characters, trimmed
- **Email**: Valid email format, lowercase, unique, max 50 characters
- **Password**: 8-50 characters, must contain:
  - At least one uppercase letter
  - At least one lowercase letter  
  - At least one number
  - At least one special character
- **Birth Date**: Valid ISO date string, user must be 18+ years old
- **Role**: Either "user" or "admin" (optional, defaults to "user")

### User Update
- All fields are optional
- Same validation rules apply when provided

## 🚫 Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional validation errors
}
```

### Common HTTP Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (authentication required)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## 🧪 Testing

### Manual Testing with cURL

**Register a new user:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123!",
    "birthDate": "1995-01-15T00:00:00.000Z"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

**Get current user (replace TOKEN with actual access token):**
```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## 📝 Development Notes

### Adding New Routes
1. Create controller methods in appropriate controller file
2. Add route definitions in routes directory
3. Mount routes in `routes/index.js`
4. Update this README with API documentation

### Database Schema Changes
1. Update the Mongoose model
2. Consider migration scripts for existing data
3. Update validation schemas
4. Test thoroughly

### Security Considerations
- Always validate and sanitize input data
- Use HTTPS in production
- Implement rate limiting
- Keep JWT secrets secure
- Regularly update dependencies

## 🚀 Deployment

### Production Checklist
- [ ] Set secure JWT secrets
- [ ] Configure MongoDB Atlas or production database
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for production domains
- [ ] Implement rate limiting
- [ ] Set up logging
- [ ] Configure process manager (PM2)
- [ ] Set up monitoring
- [ ] Configure backups

### Environment Variables for Production
```env
NODE_ENV=production
PORT=80
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gamehaven
JWT_SECRET=super-secure-secret-key
JWT_REFRESH_SECRET=super-secure-refresh-key
CLIENT_URL=https://yourdomain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Eslam Rizk**
- Email: [your-email@example.com]
- GitHub: [your-github-profile]

---

For more information or support, please contact the development team.