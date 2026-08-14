#!/bin/bash

# Major Spark Setup Script
# This script automates the setup process for the Major Spark application

echo "=================================="
echo "Major Spark - Setup Script"
echo "=================================="
echo ""

# Set project directory
PROJECT_DIR="C:/Users/maher/Desktop/MajorSpark_app"

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "✓ Python found: $(python --version)"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"
echo ""

# Create project directory
echo "Creating project directory..."
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR" || exit

# Setup Backend
echo ""
echo "=================================="
echo "Setting up Backend..."
echo "=================================="

mkdir -p backend/routes backend/services
cd backend || exit

# Create __init__.py files
touch routes/__init__.py services/__init__.py

echo "Creating Python virtual environment..."
python -m venv venv

# Activate virtual environment (Windows)
if [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

echo "Installing Python dependencies..."
pip install --upgrade pip
pip install Flask==3.0.0 Flask-SQLAlchemy==3.1.1 Flask-CORS==4.0.0 python-dotenv==1.0.0 openai==1.12.0 Werkzeug==3.0.1

echo ""
echo "⚠️  IMPORTANT: Create a .env file in the backend directory with:"
echo "   SECRET_KEY=your-secret-key-here"
echo "   OPENAI_API_KEY=your-openai-api-key-here"
echo "   DATABASE_URL=sqlite:///majorspark.db"
echo ""

# Return to project root
cd ..

# Setup Frontend
echo ""
echo "=================================="
echo "Setting up Frontend..."
echo "=================================="

echo "Creating React application..."
npx create-react-app frontend

cd frontend || exit

echo "Installing frontend dependencies..."
npm install react-router-dom@6.20.0 axios@1.6.2

echo "Creating directory structure..."
mkdir -p src/pages src/api

echo ""
echo "=================================="
echo "Setup Complete!"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Copy all backend Python files to backend/ directory"
echo "2. Copy all frontend React files to frontend/src/ directory"
echo "3. Create .env file in backend/ with your API keys"
echo "4. Start backend: cd backend && python app.py"
echo "5. Start frontend: cd frontend && npm start"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
echo "Happy coding! 🚀"
