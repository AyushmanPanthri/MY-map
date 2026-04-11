# 🧪 API Testing Guide - Vibe Atlas Backend

Complete guide to test all backend API endpoints using various methods.

## 🌐 Testing Methods

### 1. Browser Console (Easiest)
### 2. cURL (Command Line)
### 3. Postman (GUI Tool)
### 4. JavaScript Fetch

---

## ✅ Prerequisites

Make sure backend is running:
```bash
npm run dev
```

Should see:
```
✅ MongoDB Connected: localhost
✅ Server running on port 5000
```

---

## 📍 API Base URL

```
http://localhost:5000/api
```

---

## 🧪 Test Cases

### TEST 1: Health Check

**Purpose:** Verify server is running

#### Using Browser
```javascript
// Open browser console (F12) and run:
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(d => console.log(d))
```

**Expected Response:**
```json
{
  "success": true,
  "message": "🌍 Vibe Atlas API is running",
  "timestamp": "2024-04-04T10:30:00.000Z"
}
```

#### Using cURL
```bash
curl -X GET http://localhost:5000/api/health
```

---

### TEST 2: Signup (Register New User)

**Purpose:** Create new user account

#### Using Browser Console
```javascript
fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'Password123'
  })
})
.then(r => r.json())
.then(d => {
  console.log(d);
  if (d.success) {
    localStorage.setItem('token', d.token);
    console.log('Token saved!');
  }
})
```

#### Using cURL
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-04-04T10:30:00.000Z"
  }
}
```

**Save the token for next tests!**

---

### TEST 3: Signup Validation Tests

#### Missing Fields
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

**Expected Error (400):**
```json
{
  "success": false,
  "message": "Please provide name, email, and password"
}
```

#### Invalid Email
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "not-an-email",
    "password": "Password123"
  }'
```

**Expected Error (400):**
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

#### Short Password
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "pwd"
  }'
```

**Expected Error (400):**
```json
{
  "success": false,
  "message": "Password must be at least 6 characters"
}
```

#### Duplicate Email
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Expected Error (409):**
```json
{
  "success": false,
  "message": "Email already registered. Try logging in instead."
}
```

---

### TEST 4: Login

**Purpose:** Authenticate user and get token

#### Using Browser Console
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'Password123'
  })
})
.then(r => r.json())
.then(d => {
  console.log(d);
  if (d.success) {
    localStorage.setItem('token', d.token);
    console.log('✅ Login successful!');
  }
})
```

#### Using cURL
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-04-04T10:30:00.000Z"
  }
}
```

---

### TEST 5: Login Validation Tests

#### Missing Email
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"password": "Password123"}'
```

**Expected Error (400):**
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

#### Wrong Email
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "notexist@example.com",
    "password": "Password123"
  }'
```

**Expected Error (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### Wrong Password
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "WrongPassword"
  }'
```

**Expected Error (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### TEST 6: Get User Profile (Protected Route)

**Purpose:** Verify JWT authentication works

**Requirements:** Valid JWT token from login/signup

#### Using Browser Console
```javascript
const token = localStorage.getItem('token'); // From login

fetch('http://localhost:5000/api/auth/profile', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
.then(r => r.json())
.then(d => console.log(d))
```

#### Using cURL
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Replace `YOUR_TOKEN_HERE` with actual token from login**

**Expected Response (200):**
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

---

### TEST 7: Authentication Errors

#### No Token
```bash
curl -X GET http://localhost:5000/api/auth/profile
```

**Expected Error (401):**
```json
{
  "success": false,
  "message": "No token provided. Please add token to Authorization header"
}
```

#### Invalid Token
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer invalid_token_xyz"
```

**Expected Error (401):**
```json
{
  "success": false,
  "message": "Invalid or expired token",
  "error": "jwt malformed"
}
```

#### Wrong Format
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: invalid_token_xyz"
```

**Expected Error (401):**
```json
{
  "success": false,
  "message": "No token provided. Please add token to Authorization header"
}
```

---

## 🧪 Using Postman (Recommended for Testing)

### Step 1: Install Postman
[Download Postman](https://www.postman.com/downloads/) (Free)

### Step 2: Create Collection
1. Click "Collections" → "New Collection"
2. Name it "Vibe Atlas"

### Step 3: Create Requests

**Request 1: Health Check**
- Method: GET
- URL: `http://localhost:5000/api/health`
- Click Send

**Request 2: Signup**
- Method: POST
- URL: `http://localhost:5000/api/auth/signup`
- Body (JSON):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```
- Click Send
- Copy token from response

**Request 3: Login**
- Method: POST
- URL: `http://localhost:5000/api/auth/login`
- Body (JSON):
```json
{
  "email": "john@example.com",
  "password": "Password123"
}
```
- Click Send
- Copy token from response

**Request 4: Get Profile (Protected)**
- Method: GET
- URL: `http://localhost:5000/api/auth/profile`
- Headers tab: Add
  - Key: `Authorization`
  - Value: `Bearer YOUR_TOKEN_HERE`
- Click Send

---

## ✅ Testing Checklist

Use this checklist to verify everything works:

- [ ] Health check returns success
- [ ] Can signup with valid data
- [ ] Cannot signup with duplicate email
- [ ] Cannot signup with invalid email
- [ ] Cannot signup with short password
- [ ] Can login with correct credentials
- [ ] Cannot login with wrong password
- [ ] Cannot login with wrong email
- [ ] Can access profile with valid token
- [ ] Cannot access profile without token
- [ ] Cannot access profile with invalid token

---

## 🔄 Complete Test Flow

1. **Test Health Check**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Signup New User**
   ```bash
   curl -X POST http://localhost:5000/api/auth/signup \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "email": "test@example.com",
       "password": "TestPass123"
     }'
   ```
   Save the token

3. **Login**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "email": "test@example.com",
       "password": "TestPass123"
     }'
   ```
   Save the new token

4. **Get Profile**
   ```bash
   curl -X GET http://localhost:5000/api/auth/profile \
     -H "Authorization: Bearer <TOKEN_FROM_STEP_3>"
   ```

5. **Test Invalid Token**
   ```bash
   curl -X GET http://localhost:5000/api/auth/profile \
     -H "Authorization: Bearer invalid"
   ```

---

## 📝 Tips for Testing

1. **Save Tokens** - Tokens are returned in responses, copy them
2. **Check Headers** - Make sure `Content-Type: application/json` is set
3. **Bearer Format** - Use exactly `Bearer <token>` (with space)
4. **Fresh Database** - Delete users: `db.users.deleteMany({})`
5. **Debug Mode** - Check backend console for logs
6. **Network Tab** - Use browser DevTools Network tab to inspect requests/responses

---

## 🐛 Common Test Errors

**Error: Connection refused**
- Backend not running: `npm run dev`

**Error: JSON parse error**
- Make sure request body is valid JSON
- Check double quotes are used, not single

**Error: CORS error**
- Frontend domain not in CORS config
- Update `FRONTEND_URL` in `.env`

**Error: Token expired**
- Tokens expire in 7 days
- Get new token via login

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created (signup success) |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (auth error) |
| 404 | Not Found |
| 409 | Conflict (duplicate email) |
| 500 | Server Error |

---

**Happy testing! 🎉**

For more info, see [backend/README.md](./backend/README.md)
