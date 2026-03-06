@echo off
REM AI Customer Support Automation - Frontend Setup Script for Windows

echo Starting AI Customer Support Automation Frontend Setup...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js 16 or higher.
    exit /b 1
)

echo Node.js is installed: %^(node --version%^)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo npm is not installed. Please install npm.
    exit /b 1
)

echo npm is installed

REM Create .env file
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
)

REM Install dependencies
echo Installing dependencies...
call npm install

echo Frontend setup complete!
echo.
echo To start the development server, run:
echo   npm start
echo.
echo Application will be available at http://localhost:3000
