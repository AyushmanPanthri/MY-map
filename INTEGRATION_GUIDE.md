# 🌍 Integration Guide - Frontend & Backend

Connect your Vibe Atlas frontend with the secure backend authentication system.

## 📝 Setup Instructions

### Step 1: Start the Backend Server

```bash
# Navigate to backend directory
cd backend

# Install dependencies (first time only)
npm install

# Create .env file
cp .env.example .env

# Edit .env and set your MongoDB URI and JWT secret
# (See backend/README.md for detailed setup)

# Start server
npm run dev
```

Expected output:
```
✅ MongoDB Connected: localhost
╔════════════════════════════════════════╗
║  🌍 VIBE ATLAS BACKEND SERVER          ║
║  ✅ Server running on port 5000        ║
╚════════════════════════════════════════╝
```

### Step 2: Update Frontend Configuration

In your frontend code, update the API base URL to match your backend.

**In your frontend JavaScript:**
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Step 3: Implement Authentication in Frontend

## 🔗 Frontend Integration Examples

### HTML Login Form

```html
<div id="loginForm" style="display: none;">
  <div class="form-group">
    <label>Email</label>
    <input type="email" id="loginEmail" placeholder="your@email.com">
  </div>
  <div class="form-group">
    <label>Password</label>
    <input type="password" id="loginPassword" placeholder="••••••••">
  </div>
  <button onclick="handleLogin()">Sign In</button>
  <p id="loginError" style="color: red;"></p>
</div>

<div id="signupForm">
  <div class="form-group">
    <label>Full Name</label>
    <input type="text" id="signupName" placeholder="John Doe">
  </div>
  <div class="form-group">
    <label>Email</label>
    <input type="email" id="signupEmail" placeholder="your@email.com">
  </div>
  <div class="form-group">
    <label>Password</label>
    <input type="password" id="signupPassword" placeholder="••••••••">
  </div>
  <button onclick="handleSignup()">Create Account</button>
  <p id="signupError" style="color: red;"></p>
</div>
```

### JavaScript Authentication Functions

Add this to your `script.js`:

```javascript
// ============================================
// AUTHENTICATION API FUNCTIONS
// ============================================

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Handle User Signup
 */
async function handleSignup() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const errorElement = document.getElementById('signupError');

  try {
    errorElement.textContent = '';

    // Validation
    if (!name || !email || !password) {
      throw new Error('Please fill in all fields');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Make signup request
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Signup failed');
    }

    // Save token to localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    console.log('✅ Signup successful!', data.user);
    alert(`Welcome, ${data.user.name}!`);

    // Clear form
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';

    // Redirect or update UI
    updateAuthUI();

  } catch (error) {
    console.error('❌ Signup error:', error);
    errorElement.textContent = error.message || 'Signup failed. Please try again.';
  }
}

/**
 * Handle User Login
 */
async function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const errorElement = document.getElementById('loginError');

  try {
    errorElement.textContent = '';

    // Validation
    if (!email || !password) {
      throw new Error('Please enter email and password');
    }

    // Make login request
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Login failed');
    }

    // Save token to localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    console.log('✅ Login successful!', data.user);
    alert(`Welcome back, ${data.user.name}!`);

    // Clear form
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';

    // Redirect or update UI
    updateAuthUI();

  } catch (error) {
    console.error('❌ Login error:', error);
    errorElement.textContent = error.message || 'Invalid email or password';
  }
}

/**
 * Logout User
 */
function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  console.log('Logged out');
  updateAuthUI();
}

/**
 * Get User Profile (Protected Route)
 */
async function getUserProfile() {
  try {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('No token found. Please login.');
    }

    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();

    if (!data.success) {
      // Token might be expired, clear it
      localStorage.removeItem('token');
      throw new Error(data.message || 'Failed to get profile');
    }

    console.log('✅ Profile fetched:', data.user);
    return data.user;

  } catch (error) {
    console.error('❌ Profile error:', error);
    return null;
  }
}

/**
 * Update UI Based on Auth State
 */
function updateAuthUI() {
  const user = localStorage.getItem('user');
  const token = localStorage.getItem('token');

  if (user && token) {
    const userData = JSON.parse(user);
    console.log('✅ User is logged in:', userData.name);

    // Show authenticated UI
    document.getElementById('loginBtn').textContent = `${userData.name} (Logout)`;

    // You can show/hide elements based on auth state
  } else {
    console.log('❌ User is not logged in');

    // Show login UI
    document.getElementById('loginBtn').textContent = 'Login';
  }
}

/**
 * Check if User is Authenticated
 */
function isAuthenticated() {
  return !!localStorage.getItem('token');
}

/**
 * Get Stored Token
 */
function getToken() {
  return localStorage.getItem('token');
}

/**
 * Get Stored User Data
 */
function getCurrentUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// ============================================
// INITIALIZE AUTHENTICATION
// ============================================

// Call this when page loads
document.addEventListener('DOMContentLoaded', function () {
  updateAuthUI();
});
```

### Update Login Button Handler

Modify your existing login button in `script.js`:

```javascript
// Replace the existing openAuthModal function
function openAuthModal() {
  // Show signup form by default
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('signupForm').style.display = 'block';
  document.getElementById('authModal').classList.add('active');
}

// Update the login button click handler
const loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    if (isAuthenticated()) {
      // If logged in, show logout option
      if (confirm('Logout?')) {
        handleLogout();
      }
    } else {
      // If not logged in, open auth modal
      openAuthModal();
    }
  });
}
```

## 🔐 Protected Routes Pattern

Use this pattern to protect routes that require authentication:

```javascript
/**
 * Fetch with automatic token attachment
 * Attaches JWT token to Authorization header
 */
async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  return response.json();
}

// Usage:
async function getDestinations() {
  const data = await apiCall('/destinations'); // Will include token
  return data;
}
```

## 🧪 Testing the Integration

### 1. Test Signup
```
1. Open frontend in browser
2. Click "Login" button
3. Switch to "Sign Up" form
4. Enter: name, email, password
5. Click "Create Account"
6. Check console for success message
7. Verify token in localStorage (F12 > Application > Local Storage)
```

### 2. Test Login
```
1. Clear localStorage: localStorage.clear()
2. Click "Login" button
3. Enter registered email and password
4. Click "Sign In"
5. Check console for success message
```

### 3. Test Protected Route
```javascript
// In browser console:
const user = await getUserProfile();
console.log(user); // Should show user data
```

## 🛠️ Common Issues & Solutions

### CORS Error
**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Make sure backend is running on port 5000
- Check `FRONTEND_URL` in backend `.env` matches your frontend URL
- Restart backend server after changing env

### Token Invalid / Expired
**Error:** `Invalid or expired token`

**Solution:**
- Tokens expire in 7 days
- User needs to login again
- Clear localStorage: `localStorage.clear()`

### API Not Found
**Error:** `404 Not Found`

**Solution:**
- Verify API endpoint is correct: `http://localhost:5000/api/auth/...`
- Check backend server is running
- Verify MongoDB is connected

### Failed to Fetch
**Error:** `Failed to Fetch` / No response

**Solution:**
- Check backend server is running: `npm run dev`
- Check MongoDB is running locally
- Verify network connectivity
- Check browser console for detailed error

## 📊 Token Flow Diagram

```
User ─┐
      ├──> Frontend (Signup) ──> Backend (POST /auth/signup)
      │                           ├─> Validate
      │                           ├─> Hash password
      │                           ├─> Save to DB
      │                           └─> Return JWT Token
      │                                   │
      ├─────────────────────────────────┘
      │
      ├──> localStorage.setItem('token', jwt)
      │
      └──> All future API calls include:
            Authorization: Bearer <jwt>
```

## 🚀 Next Steps

1. **Add more endpoints** - User profile update, password reset, etc.
2. **Add email verification** - Send confirmation email on signup
3. **Add rate limiting** - Prevent brute force attacks
4. **Add refresh tokens** - Better security than single tokens
5. **Add social login** - Google, GitHub authentication
6. **Add user profiles** - Save preferences, favorites, etc.

## 📚 API Reference

See [backend/README.md](./backend/README.md) for complete API documentation with request/response examples.

---

**Backend running but frontend not connecting?**
- Check frontend console (F12) for detailed error messages
- Verify API_BASE_URL matches your backend port
- Ensure backend server is accepting CORS from your frontend URL
