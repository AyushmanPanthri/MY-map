# 🌍 Vibe Atlas - Complete Backend Implementation

## 📦 What's Included

A complete, production-ready Node.js/Express backend for the Vibe Atlas travel platform with:

✅ **User Authentication**
- Secure signup with validation
- Login with password verification
- JWT token-based authentication
- Protected routes

✅ **Security**
- Bcryptjs password hashing (10 salt rounds)
- JWT token generation & verification
- CORS protection
- Input validation
- Safe error messages

✅ **Database**
- MongoDB with Mongoose ODM
- User schema with timestamps
- Unique email constraint
- Password field excluded from queries

✅ **Clean Architecture**
- Modular folder structure
- Separation of concerns
- Comprehensive comments
- Consistent naming conventions

---

## 📁 Project Structure

```
SITE/
├── frontend files (index.html, style.css, script.js)
└── backend/
    ├── server.js                    # Express app & server
    ├── package.json                 # Dependencies
    ├── .env.example                 # Environment template
    ├── .gitignore                   # Git ignore rules
    ├── models/
    │   └── User.js                  # Mongoose schema
    ├── controllers/
    │   └── authController.js        # Business logic
    ├── routes/
    │   └── authRoutes.js            # API endpoints
    ├── middleware/
    │   └── auth.js                  # JWT verification
    ├── config/
    │   └── database.js              # MongoDB connection
    ├── utils/
    │   ├── jwt.js                   # Token helper functions
    │   └── validation.js            # Input validation
    └── README.md                    # Backend documentation

SITE/ (root)
├── QUICKSTART.md                    # 5-minute quick start
├── INTEGRATION_GUIDE.md             # Frontend integration
├── API_TESTING.md                   # Testing guide
└── README.md                        # Original frontend docs
```

---

## 🚀 Quick Start

### Installation (< 5 minutes)

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env
# Edit .env with MongoDB URI and JWT secret

# 4. Start server
npm run dev
```

Server runs on: `http://localhost:5000`

### Verify It Works

Open browser:
```
http://localhost:5000/api/health
```

Should see:
```json
{
  "success": true,
  "message": "🌍 Vibe Atlas API is running"
}
```

---

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|-------|
| POST | `/api/auth/signup` | Register user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/profile` | Get user profile | ✅ |

### Examples

**Signup:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Get Profile (with token):**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔐 Security Features

### Password Security
```javascript
// Passwords are hashed before storing
const salt = await bcryptjs.genSalt(10);
const hashedPassword = await bcryptjs.hash(password, salt);

// Password never sent in responses
delete user.password;
```

### JWT Authentication
```javascript
// Token expires in 7 days
const token = jwt.sign({ userId }, secret, {
  expiresIn: '7d'
});

// Verified on every protected request
const decoded = jwt.verify(token, secret);
```

### Input Validation
```javascript
// Email validation with regex
// Password minimum 6 characters
// Name 2-50 characters
// Unique email constraint on database
```

---

## 💾 Database Schema

### User Model

```javascript
{
  _id: ObjectId,
  name: String (required, 2-50 chars),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔧 Configuration

### Environment Variables (.env)

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/vibe-atlas

# Or MongoDB Atlas
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/vibe-atlas

# JWT Secret (change in production!)
JWT_SECRET=your_super_secret_key

# Server
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
```

---

## 🧪 Testing

### Using cURL
```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"User","email":"test@example.com","password":"Pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Pass123"}'
```

### Using Postman
1. Download [Postman](https://www.postman.com/downloads/)
2. Create POST request to `http://localhost:5000/api/auth/signup`
3. Set body to JSON with name, email, password
4. Send and view response

### Using Browser Console
```javascript
// Signup
fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'User',
    email: 'test@example.com',
    password: 'Pass123'
  })
})
.then(r => r.json())
.then(d => console.log(d))
```

---

## 🔗 Frontend Integration

### Step 1: Update API Base URL

In your frontend `script.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Step 2: Update Auth Modal Handler

```javascript
async function handleSignup() {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('signupName').value,
      email: document.getElementById('signupEmail').value,
      password: document.getElementById('signupPassword').value
    })
  });
  
  const data = await response.json();
  if (data.success) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  }
}
```

### Step 3: Use Token for Protected Requests

```javascript
const token = localStorage.getItem('token');

fetch(`${API_BASE_URL}/auth/profile`, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

---

## 📖 Detailed Documentation

| Document | Purpose |
|----------|---------|
| [QUICKSTART.md](./QUICKSTART.md) | 5-minute setup guide |
| [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) | Frontend integration |
| [API_TESTING.md](./API_TESTING.md) | Complete testing guide |
| [backend/README.md](./backend/README.md) | Full backend documentation |

---

## 🗂️ File Descriptions

### Core Files

**server.js** (95 lines)
- Express app initialization
- Middleware setup
- Route mounting
- Error handling
- Server startup

**models/User.js** (95 lines)
- Mongoose schema
- Password hashing middleware
- Password comparison method
- Data validation

**controllers/authController.js** (160 lines)
- signup() - Register new user
- login() - Authenticate user
- getProfile() - Get user data (protected)
- Validation and error handling

**routes/authRoutes.js** (15 lines)
- POST /auth/signup
- POST /auth/login
- GET /auth/profile (protected)

**middleware/auth.js** (40 lines)
- JWT token verification
- Token extraction from header
- User ID attachment to request
- Error handling

**config/database.js** (25 lines)
- MongoDB connection
- Connection error handling
- Connection confirmation logging

**utils/jwt.js** (30 lines)
- generateToken() - Create JWT
- verifyToken() - Verify JWT

**utils/validation.js** (50 lines)
- Email validation
- Password strength checking
- Input sanitization

---

## 🚀 Deployment

### Before Deploying

1. Generate strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

2. Update `.env` for production:
```env
NODE_ENV=production
JWT_SECRET=<strong_random_string>
MONGODB_URI=<production_mongodb>
FRONTEND_URL=<your_domain>
```

3. Use MongoDB Atlas (cloud database recommended)

### Deploy to Heroku

```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create vibe-atlas-backend

# Set environment variables
heroku config:set JWT_SECRET=<secret>
heroku config:set MONGODB_URI=<uri>

# Deploy
git push heroku main
```

---

## 🛠️ NPM Scripts

```bash
# Development (auto-reload)
npm run dev

# Production
npm start

# Install dependencies
npm install

# List packages
npm list
```

---

## 📦 Dependencies

```json
{
  "express": "4.18.2",      // Web framework
  "mongoose": "7.5.0",      // MongoDB ODM
  "bcryptjs": "2.4.3",      // Password hashing
  "jsonwebtoken": "9.1.0",  // JWT tokens
  "dotenv": "16.3.1",       // Environment variables
  "cors": "2.8.5",          // Cross-origin requests
  "express-validator": "7.0.0" // Input validation
}
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Install MongoDB or use MongoDB Atlas |
| Port 5000 in use | Change PORT in .env or kill process |
| Cannot find module | Run `npm install` |
| CORS error | Update FRONTEND_URL in .env |
| Invalid token error | Tokens expire in 7 days, login again |

---

## 🎯 Next Steps

- [ ] Start backend server: `npm run dev`
- [ ] Test API endpoints with cURL or Postman
- [ ] Integrate frontend with Auth APIs
- [ ] Test signup/login flow
- [ ] Verify JWT token protection
- [ ] Deploy to production

---

## 📊 Response Examples

### Success Responses

**Signup Success (201)**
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

**Login Success (200)**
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

### Error Responses

**Validation Error (400)**
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

**Duplicate Email (409)**
```json
{
  "success": false,
  "message": "Email already registered. Try logging in instead."
}
```

**Authentication Error (401)**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## 💡 Best Practices Implemented

✅ **Security**
- Password hashing with bcryptjs
- JWT token verification
- CORS enabled
- Input validation
- Safe error messages

✅ **Code Quality**
- Modular architecture
- Comprehensive comments
- Consistent naming
- Error handling
- Async/await patterns

✅ **Database**
- Mongoose validation
- Unique constraints
- Timestamps
- Password field protection

✅ **Development**
- Environment variables
- Development/production modes
- Auto-reload in dev
- Detailed logging

---

## 📞 Support

Check these files for help:
- **Setup issues**: [QUICKSTART.md](./QUICKSTART.md)
- **API usage**: [backend/README.md](./backend/README.md)
- **Testing**: [API_TESTING.md](./API_TESTING.md)
- **Integration**: [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)

---

## 🎉 You're All Set!

Your Vibe Atlas backend is complete and ready to use!

```
Backend: http://localhost:5000
API Health: http://localhost:5000/api/health
MongoDB: Connected
Authentication: Ready
```

**Happy coding! 🌍**

---

Created with ❤️ for secure, scalable travel platform development.
