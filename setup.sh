#!/bin/bash

# ============================================
# VIBE ATLAS BACKEND - SETUP SCRIPT
# Automated setup for development environment
# ============================================

echo "🌍 Vibe Atlas Backend Setup"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found!"
    echo "📥 Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ npm found: $(npm --version)"

# Check if we're in the backend directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found!"
    echo "📁 Please run this script from the backend directory"
    exit 1
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo ""
    echo "📋 Creating .env file from template..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo "⚠️  Please edit .env and set your MongoDB URI and JWT secret"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "╔════════════════════════════════════════╗"
echo "║  ✅ SETUP COMPLETE                    ║"
echo "╠════════════════════════════════════════╣"
echo "║  Next Steps:                           ║"
echo "║  1. Edit .env with your MongoDB URI   ║"
echo "║  2. Start server: npm run dev         ║"
echo "║  3. Test at: http://localhost:5000    ║"
echo "╚════════════════════════════════════════╝"
