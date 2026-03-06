@echo off
REM AI Customer Support Automation - Backend Setup Script for Windows

echo Starting AI Customer Support Automation Backend Setup...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Python 3 is not installed. Please install Python 3.10 or higher.
    exit /b 1
)

echo Python is installed

REM Create virtual environment
echo Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate

REM Install dependencies
echo Installing dependencies...
pip install -r requirements.txt

REM Create .env file
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo Please update .env with your configuration
)

REM Create database tables
echo Creating database tables...
python -c "from app.core.database import engine, Base; Base.metadata.create_all(bind=engine)"

echo Backend setup complete!
echo.
echo To start the backend server, run:
echo   venv\Scripts\activate
echo   python main.py
echo.
echo API will be available at http://localhost:8000
echo API documentation at http://localhost:8000/docs
