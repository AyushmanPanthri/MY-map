# 🚀 Quick Start Guide - Vibe Atlas Backend

Get the Vibe Atlas backend running in 5 minutes!

## ⚡ 30-Second Quick Start

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Start server
npm run dev
```

**Server is now running on http://localhost:5000** 🎉

## 📋 Prerequisites

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **npm** (comes with Node.js)

### Verify Installation

```bash
# Check Node.js version
node --version  # Should be v14+

# Check npm version
npm --version   # Should be v6+

# Check MongoDB (local)
mongosh        # Or 'mongo' on older versions
# Type: exit    # To exit
```

## 🛠️ Step-by-Step Setup

### Step 1: Clone/Navigate to Backend Folder

```bash
# If you haven't already
cd SITE/backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`:
- express (web framework)
- mongoose (database)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- dotenv (environment variables)
- cors (cross-origin requests)

**Time: ~2 minutes** ⏱️

### Step 3: Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env
```

**Edit `.env` file:**

**Option A: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/vibe-atlas
JWT_SECRET=your_super_secret_key_change_this
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Option B: MongoDB Atlas (Cloud)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (free)
3. Create a cluster
4. Get connection string
5. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vibe-atlas
JWT_SECRET=your_super_secret_key_change_this
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Step 4: Ensure MongoDB is Running

**Local MongoDB:**
```bash
# Windows (Command Prompt)
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**MongoDB Atlas:**
- No installation needed, it's cloud-based
- Just ensure connection string is in `.env`

### Step 5: Start the Server

```bash
# Development mode (auto-reload on file changes)
npm run dev

# OR Production mode
npm start
```

Expected output:
```
✅ MongoDB Connected: localhost
╔════════════════════════════════════════╗
║  🌍 VIBE ATLAS BACKEND SERVER          ║
║  ✅ Server running on port 5000        ║
║  ✅ Environment: development           ║
║  ✅ API: http://localhost:5000         ║
║  ✅ Health: http://localhost:5000/api/health
╚════════════════════════════════════════╝
```

## ✅ Verify Backend is Working

Open your browser and visit:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "success": true,
  "message": "🌍 Vibe Atlas API is running",
  "timestamp": "2024-04-04T10:30:00.000Z"
}
```

## 🧪 Quick API Test

### Test Signup (in browser console or Postman)

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

### Test Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 🔗 Connect Frontend

See [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for detailed frontend integration steps.

**Quick version:**
```javascript
// In frontend script.js
const API_BASE_URL = 'http://localhost:5000/api';

// Signup
const response = await fetch(`${API_BASE_URL}/auth/signup`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, password })
});

// Login
const response = await fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

## 📚 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/signup` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/profile` | Get user profile | ✅ |
| GET | `/api/health` | Health check | ❌ |

For full API documentation, see [backend/README.md](./backend/README.md)

## 🐛 Troubleshooting

### Problem: "Cannot connect to MongoDB"
```
❌ Error connecting to MongoDB: connect ECONNREFUSED
```
**Solution:**
- Start MongoDB: `mongod`
- Or use MongoDB Atlas cloud service
- Check `MONGODB_URI` in `.env`

### Problem: "Port 5000 is already in use"
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
```

### Problem: "Cannot find module 'express'"
```
Cannot find module 'express'
```
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Problem: "CORS error in browser"
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Update `FRONTEND_URL` in `.env` to your frontend URL
- Restart server: `npm run dev`

## 🎯 File Structure

```
backend/
├── server.js                 # Main server file
├── package.json             # Dependencies
├── .env                     # Environment variables (create from .env.example)
├── models/
│   └── User.js              # User schema
├── controllers/
│   └── authController.js    # Signup/Login logic
├── routes/
│   └── authRoutes.js        # API endpoints
├── middleware/
│   └── auth.js              # JWT verification
├── config/
│   └── database.js          # MongoDB connection
└── utils/
    ├── jwt.js               # Token functions
    └── validation.js        # Input validation
```

## 💡 Tips

1. **Use Postman** for testing APIs ([Download](https://www.postman.com/downloads/))
2. **Monitor logs** - Backend logs all actions to console
3. **Save tokens** - Copy JWT tokens for testing protected routes
4. **Reset database** - Delete MongoDB data: `db.users.deleteMany({})`
5. **Auto-reload** - Use `npm run dev` during development

## 🚀 Next Steps

1. ✅ Backend is running
2. 📱 [Integrate frontend](./INTEGRATION_GUIDE.md)
3. 🧪 Test signup/login
4. 🔐 Verify token works
5. 🎉 Build your features!

## 📞 Need Help?

Check these files for detailed information:
- **API Docs**: `backend/README.md`
- **Frontend Integration**: `INTEGRATION_GUIDE.md`
- **Code Comments**: Every function is documented
- **Console Logs**: Backend prints detailed logs

---

**🎉 You're all set! Happy coding!**

Backend: http://localhost:5000  
API Health: http://localhost:5000/api/health
