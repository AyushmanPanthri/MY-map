# 🔧 Environment Configuration Guide

Complete guide for setting up environment variables for different scenarios.

## 📁 File: `.env`

The `.env` file stores sensitive configuration. It's NOT committed to git (see `.gitignore`).

### Create .env File

```bash
# Copy from template
cp .env.example .env

# Or manually create in backend folder
touch .env
```

### Edit with your values
- Windows: Use Notepad or VS Code
- macOS/Linux: Use any text editor

---

## 🔑 Environment Variables

### LOCAL DEVELOPMENT

**Use this when running backend locally:**

```env
# Database - Local MongoDB
MONGODB_URI=mongodb://localhost:27017/vibe-atlas

# JWT Secret (for development, change in production!)
JWT_SECRET=your_development_secret_key_change_in_production

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

**Prerequisites:**
- MongoDB installed locally
- Accessible at localhost:27017

### MONGODB ATLAS (Cloud Database)

**Use this for cloud MongoDB:**

```env
# Atlas Connection String
# Format: mongodb+srv://username:password@cluster.mongodb.net/database
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.abc123.mongodb.net/vibe-atlas

# JWT Secret
JWT_SECRET=your_atlas_secret_key_change_in_production

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**How to get Atlas URI:**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up (free)
3. Create cluster
4. Click "Connect"
5. Choose "Connect your application"
6. Copy connection string
7. Replace `<username>` and `<password>` with your credentials

### PRODUCTION DEPLOYMENT

**Use this for live deployment:**

```env
# MongoDB Production
MONGODB_URI=mongodb+srv://prod_user:strong_password@prod-cluster.abc123.mongodb.net/vibe-atlas

# Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1

# Server Configuration
PORT=5000
NODE_ENV=production

# Your actual domain
FRONTEND_URL=https://your-domain.com
```

### HEROKU DEPLOYMENT

**Set variables via Heroku CLI:**

```bash
# Set variables
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_strong_secret
heroku config:set FRONTEND_URL=https://your-site.com
heroku config:set NODE_ENV=production

# View all variables
heroku config

# Unset a variable
heroku config:unset VARIABLE_NAME
```

### RENDER/RAILWAY DEPLOYMENT

**Set variables in dashboard:**

1. Go to project settings
2. Environment variables section
3. Add each variable:
   - Key: `MONGODB_URI`
   - Value: `mongodb+srv://...`
4. Repeat for other variables

---

## 🔐 Security Best Practices

### JWT Secret

**Development (OK for testing):**
```
JWT_SECRET=my_development_key
```

**Production (MUST generate strong key):**

```bash
# Generate random secret (Linux/macOS)
openssl rand -hex 32

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Output example:
# 7d8f2c1a9e3b4f6d7c1a9b3e2d5f8a1c4b7e9d2f5a8c1e4b7d9a2c5e8f1a4
```

### Password Protection

**Never:**
- ❌ Commit `.env` to git
- ❌ Share secrets in messages
- ❌ Use weak/simple secrets
- ❌ Hardcode secrets in code

**Always:**
- ✅ Use `.env` file (excluded in `.gitignore`)
- ✅ Generate strong random secrets
- ✅ Rotate secrets regularly
- ✅ Use environment variables
- ✅ Different secrets for dev/prod

---

## 🗂️ Variable Descriptions

### MONGODB_URI

**What:** Database connection string

**Local MongoDB:**
```
mongodb://localhost:27017/vibe-atlas
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster.abc123.mongodb.net/vibe-atlas
```

**Includes:**
- Protocol: `mongodb://` or `mongodb+srv://`
- Host: localhost or Atlas domain
- Port: 27017 (default)
- Database name: `vibe-atlas`

### JWT_SECRET

**What:** Secret key for signing JWT tokens

**Requirements:**
- Minimum 32 characters (for security)
- Random, unpredictable
- Different for each environment
- Never shared or hardcoded

**Generate secure secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### PORT

**What:** Server listening port

**Default:** `5000`

**Options:**
- Development: Any unused port (8000, 3000, 5000, etc.)
- Production: Use port 80 (HTTP) or 443 (HTTPS) behind reverse proxy

### NODE_ENV

**What:** Environment type

**Values:**
- `development` - Shows detailed errors, enables hot reload
- `production` - Optimized, minimal errors shown

**Affects:** Logging, error messages, performance

### FRONTEND_URL

**What:** URL where frontend is hosted (for CORS)

**Examples:**
- Local: `http://localhost:3000`
- Deployed: `https://your-domain.com`
- Staging: `https://staging.your-domain.com`

**Used for:** CORS protection (only allow requests from this URL)

---

## ✅ Verification Checklist

Before starting server:

- [ ] `.env` file created in `backend/` folder
- [ ] `MONGODB_URI` is set and valid
- [ ] `JWT_SECRET` is set (strong random string)
- [ ] `PORT` is set (default 5000)
- [ ] `NODE_ENV` is set
- [ ] `FRONTEND_URL` is set
- [ ] `.env` is NOT committed to git (check `.gitignore`)
- [ ] MongoDB is running (if using local)

### Verify MongoDB Connection

```bash
# If using local MongoDB
mongosh

# Should show: 
# Current Mongosh version: ...
# Connected to: mongodb://localhost:27017

# Type: exit
```

---

## 🚨 Common Issues

### Issue: "MongoError: connect ECONNREFUSED"

**Cause:** MongoDB not running

**Fix:**
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Issue: "TypeError: Cannot read property 'substr' of undefined"

**Cause:** Missing environment variable

**Fix:**
- Check all required variables are in `.env`
- Restart server: `npm run dev`
- Check console for which variable is missing

### Issue: "CORS error" in browser

**Cause:** FRONTEND_URL doesn't match

**Fix:**
```env
# If frontend is at http://localhost:3000
FRONTEND_URL=http://localhost:3000

# If deployed at https://example.com
FRONTEND_URL=https://example.com
```

### Issue: "JWT secret is weak"

**Cause:** Using short or simple secret

**Fix:**
```bash
# Generate new strong secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Update .env
JWT_SECRET=<output_from_above>
```

---

## 🔄 Environment-Specific Setup

### For Testing

```env
MONGODB_URI=mongodb://localhost:27017/vibe-atlas-test
JWT_SECRET=test_secret_do_not_use_in_production
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### For CI/CD Pipeline

```env
MONGODB_URI=${{ secrets.MONGODB_URI }}
JWT_SECRET=${{ secrets.JWT_SECRET }}
PORT=5000
NODE_ENV=production
FRONTEND_URL=${{ secrets.FRONTEND_URL }}
```

---

## 📋 MongoDB Atlas Setup Guide

### Step 1: Create Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Start Free"
3. Enter email and password
4. Agree to terms and create account

### Step 2: Create Cluster
1. Click "Create"
2. Select "Shared" (Free tier)
3. Choose region closest to you
4. Click "Create"
5. Wait for cluster to deploy (5-10 minutes)

### Step 3: Create User
1. Click "Security" → "Database Access"
2. Click "Add New Database User"
3. Enter username (e.g., `vibe-atlas-user`)
4. Enter password (generate strong one)
5. Click "Create User"

### Step 4: Get Connection String
1. Click "Databases"
2. Click "Connect" on your cluster
3. Select "Connect your application"
4. Copy connection string
5. Replace `<username>` and `<password>` with your credentials

**Example:**
```
mongodb+srv://vibe-atlas-user:MyPassword123@cluster0.xyz.mongodb.net/vibe-atlas
```

### Step 5: Add to .env
```env
MONGODB_URI=mongodb+srv://vibe-atlas-user:MyPassword123@cluster0.xyz.mongodb.net/vibe-atlas
```

---

## 🔐 Generating Secrets

### Strong JWT Secret

```bash
# Node.js (best option)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# OpenSSL (macOS/Linux)
openssl rand -hex 32

# Python
python3 -c "import secrets; print(secrets.token_hex(32))"
```

### Output Example
```
7d8f2c1a9e3b4f6d7c1a9b3e2d5f8a1c4b7e9d2f5a8c1e4b7d9a2c5e8f1a4c
```

---

## 💾 Example .env Files

### Complete Minimal Setup

```env
MONGODB_URI=mongodb://localhost:27017/vibe-atlas
JWT_SECRET=dev_secret_change_in_production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Complete Production Setup

```env
MONGODB_URI=mongodb+srv://prod_user:SecurePass123!@prod-cluster.abc123.mongodb.net/vibe-atlas
JWT_SECRET=7d8f2c1a9e3b4f6d7c1a9b3e2d5f8a1c4b7e9d2f5a8c1e4b7d9a2c5e8f1a4c
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://vibe-atlas.com
```

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Generate new strong JWT_SECRET
- [ ] Use MongoDB Atlas (not local)
- [ ] Set NODE_ENV=production
- [ ] Update FRONTEND_URL to your domain
- [ ] Test all endpoints
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging
- [ ] Backup database regularly
- [ ] Store .env safely (never in git)

---

## 📝 Notes

- `.env` is loaded automatically by `dotenv` package
- Changes to `.env` require server restart
- `.env.example` is for documentation (no secrets)
- Never commit `.env` to version control
- Use secrets management in production (AWS Secrets Manager, etc.)

---

**Configuration is complete! Your backend is ready to run.** 🎉
