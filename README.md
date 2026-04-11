# 🌍 Vibe Atlas Backend - Secure Authentication Server

A production-ready Node.js/Express backend for the Vibe Atlas travel platform with JWT-based authentication, MongoDB integration, and bcrypt password hashing.

## 📋 Features

### ✅ User Authentication
- **Signup** - Register new users with email validation
- **Login** - Authenticate with email and password
- **Protected Routes** - JWT middleware protects private endpoints
- **Password Hashing** - bcryptjs with salt rounds = 10
- **Duplicate Email Prevention** - Unique email constraint on database

### ✅ Security
- **JWT Tokens** - Secure token-based authentication
- **Password Hashing** - Never stores plaintext passwords
- **Environment Variables** - Secrets stored in .env file
- **CORS Protection** - Configurable cross-origin requests
- **Error Handling** - Safe error messages without exposing internals

### ✅ Database
- **MongoDB** - NoSQL database with Mongoose ODM
- **User Schema** - Complete user data model with validation
- **Timestamps** - Auto-track created and updated dates

## 📁 Project Structure

```
backend/
├── models/
│   └── User.js                    # User schema with bcrypt integration
├── controllers/
│   └── authController.js          # Signup, login, profile logic
├── routes/
│   └── authRoutes.js              # Auth API endpoints
├── middleware/
│   └── auth.js                    # JWT verification middleware
├── config/
│   └── database.js                # MongoDB connection
├── utils/
│   └── jwt.js                     # Token generation & verification
├── server.js                      # Main Express application
├── package.json                   # Dependencies
├── .env.example                   # Environment variables template
└── README.md                      # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your configuration
```

4. **Configure Environment Variables**

Edit `.env` file:
```env
# MongoDB connection
MONGODB_URI=mongodb://localhost:27017/vibe-atlas

# JWT secret key (change this to a strong random string)
JWT_SECRET=your_super_secret_key_here_change_in_production

# Server port
PORT=5000

# Environment
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

### Running the Server

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

You should see:
```
╔════════════════════════════════════════╗
║  🌍 VIBE ATLAS BACKEND SERVER          ║
╠════════════════════════════════════════╣
║  ✅ Server running on port 5000        ║
║  ✅ Environment: development           ║
║  ✅ API: http://localhost:5000         ║
║  ✅ Health: http://localhost:5000/api/health
╚════════════════════════════════════════╝
```

## 📚 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Public Endpoints

#### 1. Signup (Register New User)
```
POST /auth/signup
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-04-04T10:30:00.000Z"
  }
}
```

**Error Response (409) - Email Already Exists:**
```json
{
  "success": false,
  "message": "Email already registered. Try logging in instead."
}
```

#### 2. Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-04-04T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Protected Endpoints

#### 3. Get User Profile
```
GET /auth/profile
```

**Headers Required:**
```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-04-04T10:30:00.000Z"
  }
}
```

**Error Response (401) - No Token:**
```json
{
  "success": false,
  "message": "No token provided. Please add token to Authorization header"
}
```

### Health Check

#### Server Health
```
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "🌍 Vibe Atlas API is running",
  "timestamp": "2024-04-04T10:30:00.000Z"
}
```

## 🔐 Security Features

### Password Security
- **Bcryptjs hashing** with 10 salt rounds
- **Automatic hashing** before database save
- **Never returned** in API responses
- **Compared securely** during login

### JWT Security
- **Token expiration** in 7 days
- **Signed with secret** from environment variables
- **Verified** on every protected route
- **Bearer token** format in Authorization header

### Data Validation
- **Email validation** with regex pattern
- **Password minimum** 6 characters
- **Name validation** 2-50 characters
- **Unique email constraint** on database level

### Error Handling
- **Safe error messages** (no internal details exposed)
- **Proper HTTP status codes** (400, 401, 404, 500)
- **Validation errors detail** for debugging

## 🛠️ Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `MONGODB_URI` | localhost:27017/vibe-atlas | Database connection string |
| `JWT_SECRET` | your_secret_key | Secret key for JWT signing |
| `PORT` | 5000 | Server port |
| `NODE_ENV` | development | Environment (development/production) |
| `FRONTEND_URL` | http://localhost:3000 | CORS allowed origin |

### MongoDB Setup

**Local MongoDB (if installed):**
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**MongoDB Atlas (Cloud):**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`

**Example Atlas URI:**
```
mongodb+srv://username:password@cluster.mongodb.net/vibe-atlas
```

## 🧪 Testing with Postman/cURL

### Test Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "password123"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "password123"
  }'
```

### Test Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework |
| mongoose | ^7.5.0 | MongoDB ODM |
| bcryptjs | ^2.4.3 | Password hashing |
| jsonwebtoken | ^9.1.0 | JWT generation & verification |
| dotenv | ^16.3.1 | Environment variables |
| cors | ^2.8.5 | Cross-origin requests |
| express-validator | ^7.0.0 | Input validation |
| nodemon | ^3.0.1 | Auto-reload (dev) |

## 🚀 Production Deployment

### Before Deploying

1. **Generate strong JWT secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

2. **Update .env for production:**
```env
NODE_ENV=production
JWT_SECRET=<your_strong_secret>
MONGODB_URI=<production_mongodb_uri>
FRONTEND_URL=<your_frontend_url>
PORT=5000
```

3. **Use MongoDB Atlas** (recommended over local MongoDB)

4. **Enable HTTPS** on your server

### Deployment Platforms

**Heroku:**
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create vibe-atlas-backend

# Set environment variables
heroku config:set JWT_SECRET=<strong_secret>
heroku config:set MONGODB_URI=<atlas_uri>

# Deploy
git push heroku main
```

**Railway/Render:**
1. Connect GitHub repository
2. Set environment variables in dashboard
3. Deploy

**AWS/Azure/GCP:**
- Use their respective Node.js deployment guides
- Manage environment variables via dashboard

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Check MongoDB is running: `mongosh` or `mongo`
- Verify `MONGODB_URI` in .env
- Check firewall/network settings

### Cannot create property on null
- Ensure Node.js version is 14+
- Clear node_modules: `rm -rf node_modules && npm install`

### JWT Token Errors
- Verify token format: `Authorization: Bearer <token>`
- Check token hasn't expired (7 days)
- Verify `JWT_SECRET` matches in .env

### CORS Errors
- Update `FRONTEND_URL` in .env
- Ensure backend CORS is configured correctly
- Check browser console for exact error message

## 📝 Code Examples

### Using with Frontend

**Signup in JavaScript:**
```javascript
const signup = async (name, email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('token', data.token);
    console.log('User registered:', data.user);
  }
};
```

**Login in JavaScript:**
```javascript
const login = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('token', data.token);
    console.log('Login successful:', data.user);
  }
};
```

**Get Profile with Token:**
```javascript
const getProfile = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/auth/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  const data = await response.json();
  
  if (data.success) {
    console.log('User profile:', data.user);
  }
};
```

## 📈 Future Enhancements

- [ ] Email verification (OTP/confirmation email)
- [ ] Password reset functionality
- [ ] Social login (Google, GitHub)
- [ ] Two-factor authentication (2FA)
- [ ] Rate limiting on auth endpoints
- [ ] User role-based access control (RBAC)
- [ ] Refresh tokens for better security
- [ ] Audit logging for security events

## 📄 License

MIT License - Feel free to use for personal and commercial projects

## 👨‍💻 Created with ❤️

Built with security best practices, clean code architecture, and production-ready features.

---

**Need help? Check the code comments for detailed explanations of each component.**
