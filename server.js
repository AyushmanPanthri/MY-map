// ============================================
// VIBE ATLAS BACKEND - MAIN SERVER FILE
// ============================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');

// Initialize Express app
const app = express();

// ============================================
// MIDDLEWARE
// ============================================

// Connect to MongoDB
connectDB();

// Body parser - Parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS - Allow requests from frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// ============================================
// ROUTES
// ============================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🌍 Vibe Atlas API is running',
    timestamp: new Date()
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// ============================================
// ERROR HANDLING - 404
// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// ============================================
// GLOBAL ERROR HANDLER
// ============================================

app.use((error, req, res, next) => {
  console.error('❌ Error:', error);

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? error : {}
  });
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🌍 VIBE ATLAS BACKEND SERVER          ║
╠════════════════════════════════════════╣
║  ✅ Server running on port ${PORT}      ║
║  ✅ Environment: ${process.env.NODE_ENV || 'development'}            ║
║  ✅ API: http://localhost:${PORT}       ║
║  ✅ Health: http://localhost:${PORT}/api/health ║
╚════════════════════════════════════════╝
  `);
});

// ============================================
// GRACEFUL SHUTDOWN
// ============================================

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = app;
