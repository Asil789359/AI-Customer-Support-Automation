#!/bin/bash

# AI Customer Support Automation - Backend Setup Script

echo "🚀 Setting up AI Customer Support Automation Backend..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.10 or higher."
    exit 1
fi

echo "✅ Python is installed"

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "🔗 Activating virtual environment..."
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

# Create .env file
if [ ! -f .env ]; then
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please update .env with your configuration"
fi

# Create database tables
echo "🗄️  Creating database tables..."
python -c "from app.core.database import engine, Base; Base.metadata.create_all(bind=engine)"

echo "✅ Backend setup complete!"
echo ""
echo "To start the backend server, run:"
echo "  source venv/bin/activate  # On Windows: venv\Scripts\activate"
echo "  python main.py"
echo ""
echo "API will be available at http://localhost:8000"
echo "API documentation at http://localhost:8000/docs"
