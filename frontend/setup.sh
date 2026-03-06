#!/bin/bash

# AI Customer Support Automation - Frontend Setup Script

echo "🚀 Setting up AI Customer Support Automation Frontend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

echo "✅ Node.js $(node --version) is installed"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm $(npm --version) is installed"

# Create .env file
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
fi

# Install dependencies
echo "📥 Installing dependencies..."
npm install

echo "✅ Frontend setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm start"
echo ""
echo "Application will be available at http://localhost:3000"
