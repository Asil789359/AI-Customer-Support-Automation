# Quick Start Guide

Get your AI Customer Support Automation application up and running in minutes!

## Prerequisites

### Required Software
- **Python 3.10+** - [Download](https://www.python.org/downloads/)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **PostgreSQL 12+** - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)

## Quick Start (Manual Setup)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Run setup script
# On macOS/Linux:
chmod +x setup.sh
./setup.sh

# On Windows:
setup.bat

# Start the backend server
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```

The API will be available at: **http://localhost:8000**
API docs at: **http://localhost:8000/docs**

### 2. Frontend Setup (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Run setup script
# On macOS/Linux:
chmod +x setup.sh
./setup.sh

# On Windows:
setup.bat

# Start the development server
npm start
```

The application will be available at: **http://localhost:3000**

## Docker Setup (Recommended)

### Prerequisites
- **Docker** - [Download](https://www.docker.com/products/docker-desktop)
- **Docker Compose** - Included with Docker Desktop

### Steps

```bash
# Navigate to project root
cd AI\ Customer\ Support\ Automation

# Create .env file with your settings
cp backend/.env.example backend/.env

# Start all services
docker-compose up --build

# Access the application
Frontend: http://localhost:3000
API: http://localhost:8000
API Docs: http://localhost:8000/docs
```

### Stop Services

```bash
docker-compose down
```

## Configuration

### Backend Configuration (.env)

Edit `backend/.env` with your settings:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/customer_support_ai

# JWT
SECRET_KEY=your-secret-key-generate-a-random-string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS (allowed origins for frontend)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000

# OpenAI API (for AI features)
OPENAI_API_KEY=sk-your-openai-key

# Application
DEBUG=True
```

### Frontend Configuration (.env)

Edit `frontend/.env` with your settings:

```env
REACT_APP_API_URL=http://localhost:8000/api/v1
```

## Default Credentials

The application includes a mock authentication system. Use any email and password to login during development:

- **Email**: any@email.com
- **Password**: any password

*Note: Implement proper authentication in production!*

## Project Structure

```
AI Customer Support Automation/
├── backend/               # FastAPI Python backend
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── models/       # Database models
│   │   ├── services/     # Business logic
│   │   ├── schemas/      # Request/Response schemas
│   │   └── core/         # Configuration and DB
│   ├── main.py           # Entry point
│   ├── requirements.txt   # Dependencies
│   └── Dockerfile        # Container config
│
├── frontend/             # React frontend
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API integration
│   │   ├── store/        # State management
│   │   └── styles/       # CSS styles
│   ├── package.json      # Dependencies
│   └── Dockerfile        # Container config
│
├── docker-compose.yml    # Multi-container setup
└── README.md            # Full documentation
```

## Features

### ✅ Implemented
- Project scaffolding
- Database models and schemas
- API routes (basic implementation)
- Frontend UI components
- State management (Zustand)
- Material-UI styling
- Docker configuration

### 🔄 In Development
- Authentication system
- OpenAI integration
- Call transcription and summarization
- Knowledge base semantic search
- Auto-ticket categorization
- Sentiment analysis

## API Endpoints

### Health Check
- `GET /health` - Check API status

### ChatBot
- `POST /api/v1/chatbot` - Send message to chatbot
- `POST /api/v1/chatbot/intent-classify` - Classify user intent

### Tickets
- `POST /api/v1/tickets` - Create ticket
- `GET /api/v1/tickets` - List tickets
- `GET /api/v1/tickets/{id}` - Get ticket details
- `PUT /api/v1/tickets/{id}` - Update ticket

### Knowledge Base
- `POST /api/v1/knowledge-base` - Create article
- `POST /api/v1/knowledge-base/search` - Search articles
- `GET /api/v1/knowledge-base/ticket/{id}` - Get relevant articles

### Call Summary
- `POST /api/v1/call-summary` - Create call summary
- `GET /api/v1/call-summary/{id}` - Get summary details
- `POST /api/v1/call-summary/analyze` - Analyze transcript

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 8000
netstat -tulpn | grep :8000

# Kill process
kill -9 <PID>

# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Database Connection Error

```bash
# Check PostgreSQL is running
psql -U postgres -h localhost

# Reset database
dropdb customer_support_ai
createdb customer_support_ai
```

### Node Modules Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Set up authentication** - Implement JWT-based login system
2. **Integrate OpenAI** - Add AI chatbot and summarization
3. **Add advanced features** - Implement auto-categorization and routing
4. **Deploy to production** - Use Azure, AWS, or Heroku
5. **Add tests** - Unit and integration tests
6. **CI/CD pipeline** - GitHub Actions, GitLab CI, etc.

## Support

For issues and questions, please check:
- [README.md](../README.md) - Full documentation
- API documentation at `http://localhost:8000/docs`
- Check console for error messages

## License

MIT License - See LICENSE file for details
