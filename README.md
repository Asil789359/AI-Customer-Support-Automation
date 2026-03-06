# AI Customer Support Automation

A full-stack application that combines AI-powered customer support features with a comprehensive ticket management system.

## Features

- **AI ChatBot**: Intelligent conversational AI for customer support
- **Ticket Automation**: Automated ticket creation, categorization, and routing
- **Knowledge Base**: AI-powered knowledge management system
- **Call Summarization**: Automatic call transcript analysis and summarization
- **Analytics Dashboard**: Real-time metrics and performance insights

## Project Structure

```
.
├── backend/                 # FastAPI Python backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── models/         # Database models
│   │   ├── services/       # Business logic
│   │   ├── schemas/        # Pydantic schemas
│   │   └── core/           # Configuration and database
│   ├── main.py             # Application entry point
│   ├── requirements.txt     # Python dependencies
│   └── .env.example        # Environment variables template
│
└── frontend/               # React frontend
    ├── public/             # Static files
    ├── src/
    │   ├── components/     # React components
    │   ├── pages/          # Page components
    │   ├── services/       # API services
    │   ├── store/          # Zustand store
    │   ├── styles/         # CSS styles
    │   ├── App.js          # Main App component
    │   └── index.js        # React entry point
    ├── package.json        # Node dependencies
    └── .env.example        # Environment variables
```

## Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL
- **Authentication**: JWT
- **ORM**: SQLAlchemy

### Frontend
- **Framework**: React 18
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 16+
- PostgreSQL 12+

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run database migrations:
```bash
# Create tables
python -c "from app.core.database import engine, Base; Base.metadata.create_all(bind=engine)"
```

6. Start the backend server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation.

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/customer_support_ai
SECRET_KEY=your-secret-key
OPENAI_API_KEY=your-openai-key
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000/api/v1
```

## Features Implementation Status

- [x] Project structure and scaffolding
- [x] Database models
- [x] API routes (basic)
- [x] Frontend UI components
- [ ] Database models and migrations
- [ ] Authentication system
- [ ] AI chatbot integration
- [ ] Ticket auto-categorization
- [ ] Call summarization
- [ ] Knowledge base search

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## License

MIT
