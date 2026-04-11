@echo off
REM ============================================
REM VIBE ATLAS BACKEND - SETUP SCRIPT (Windows)
REM Automated setup for development environment
REM ============================================

echo.
echo 🌍 Vibe Atlas Backend Setup
echo ================================

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js not found!
    echo 📥 Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js found: %NODE_VERSION%
echo ✅ npm found: %NPM_VERSION%

REM Check if we're in the backend directory
if not exist "package.json" (
    echo.
    echo ❌ package.json not found!
    echo 📁 Please run this script from the backend directory
    pause
    exit /b 1
)

echo.
echo 📦 Installing dependencies...
call npm install

if %errorlevel% equ 0 (
    echo ✅ Dependencies installed successfully
) else (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Check if .env exists
if not exist ".env" (
    echo.
    echo 📋 Creating .env file from template...
    copy .env.example .env
    echo ✅ Created .env file
    echo ⚠️  Please edit .env and set your MongoDB URI and JWT secret
) else (
    echo ✅ .env file already exists
)

echo.
echo ╔════════════════════════════════════════╗
echo ║  ✅ SETUP COMPLETE                    ║
echo ╠════════════════════════════════════════╣
echo ║  Next Steps:                           ║
echo ║  1. Edit .env with your MongoDB URI   ║
echo ║  2. Start server: npm run dev         ║
echo ║  3. Test at: http://localhost:5000    ║
echo ╚════════════════════════════════════════╝
echo.

pause
