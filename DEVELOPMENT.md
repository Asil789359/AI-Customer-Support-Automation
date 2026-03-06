# Development Guide

This guide covers development practices, architecture patterns, and workflow for the AI Customer Support Automation project.

## Architecture Overview

### Backend Architecture (FastAPI)

```
Request → Router → Service → Database
   ↓
Response
```

**Layers:**
1. **Routes (API)**: Handle HTTP requests, validation
2. **Services**: Business logic, external API calls
3. **Models**: Database ORM models
4. **Schemas**: Pydantic validation schemas
5. **Core**: Configuration, database connection

### Frontend Architecture (React)

```
Components → Store (Zustand) → Services (Axios) → Backend API
```

**Structure:**
1. **Pages**: Full page components
2. **Components**: Reusable UI components
3. **Services**: API integration (Axios)
4. **Store**: State management (Zustand)
5. **Styles**: CSS and theming

## Development Workflow

### Adding a New Feature

#### 1. Backend Development

**Step 1: Create database model** (`app/models/`)
```python
# app/models/example.py
from sqlalchemy import Column, String, Integer, DateTime
from app.core.database import Base

class Example(Base):
    __tablename__ = "examples"
    
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    # ... other fields
```

**Step 2: Create Pydantic schema** (`app/schemas/`)
```python
# app/schemas/example.py
from pydantic import BaseModel

class ExampleCreate(BaseModel):
    name: str
    
class ExampleRead(BaseModel):
    id: int
    name: str
    
    class Config:
        from_attributes = True
```

**Step 3: Create service** (`app/services/`)
```python
# app/services/example_service.py
from sqlalchemy.orm import Session
from app.models.example import Example

class ExampleService:
    @staticmethod
    async def create(data: dict, db: Session):
        db_item = Example(**data)
        db.add(db_item)
        db.commit()
        db.refresh(db_item)
        return db_item
```

**Step 4: Create API routes** (`app/api/routes/`)
```python
# app/api/routes/example.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.example_service import ExampleService
from app.schemas.example import ExampleCreate, ExampleRead

router = APIRouter()

@router.post("", response_model=ExampleRead)
async def create_example(
    data: ExampleCreate,
    db: Session = Depends(get_db)
):
    return await ExampleService.create(data.dict(), db)
```

**Step 5: Include router in main.py**
```python
from app.api.routes import example

app.include_router(
    example.router,
    prefix="/api/v1/examples",
    tags=["examples"]
)
```

#### 2. Frontend Development

**Step 1: Create API service** (`src/services/`)
```javascript
// src/services/exampleService.js
import api from './api';

export const exampleService = {
  create: (data) => api.post('/examples', data),
  get: (id) => api.get(`/examples/${id}`),
  list: () => api.get('/examples'),
  update: (id, data) => api.put(`/examples/${id}`, data),
};
```

**Step 2: Create page component** (`src/pages/`)
```javascript
// src/pages/Example.js
import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { exampleService } from '../services/exampleService';

const Example = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCreate = async (data) => {
    setLoading(true);
    try {
      const response = await exampleService.create(data);
      setItems([...items, response.data]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4">Example Feature</Typography>
      {/* Component content */}
    </Box>
  );
};

export default Example;
```

**Step 3: Add route in App.js**
```javascript
import Example from './pages/Example';

// In App component:
<Route path="/example" element={<Example />} />
```

**Step 4: Update navigation**
Update `src/components/Layout.js` to include the new route in the menu.

## Code Standards

### Python (Backend)

**Naming Conventions:**
- Classes: `PascalCase` (e.g., `UserService`)
- Functions: `snake_case` (e.g., `get_user`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_TIMEOUT`)

**Code Style:**
- Follow PEP 8
- Use type hints
- Document functions with docstrings

**Example:**
```python
def create_ticket(subject: str, description: str, db: Session) -> Ticket:
    """
    Create a new support ticket.
    
    Args:
        subject: Ticket subject
        description: Ticket description
        db: Database session
        
    Returns:
        Created ticket object
    """
    ticket = Ticket(subject=subject, description=description)
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket
```

### JavaScript (Frontend)

**Naming Conventions:**
- Components: `PascalCase` (e.g., `UserCard`)
- Functions: `camelCase` (e.g., `getUserData`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_URL`)

**Code Style:**
- Use ES6+ syntax
- Prefer const over let
- Add comments for complex logic

**Example:**
```javascript
// Good
const fetchUserData = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error;
  }
};

// Bad
function fetch_user_data(user_id) {
  var response = api.get('/users/' + user_id);
  return response;
}
```

## Testing

### Backend Testing (Pytest)

```python
# tests/test_services.py
import pytest
from app.services.ticket_service import TicketService
from app.schemas.ticket import TicketCreate

@pytest.mark.asyncio
async def test_create_ticket(db_session):
    """Test ticket creation"""
    ticket_data = TicketCreate(
        subject="Test",
        description="Test description"
    )
    ticket = await TicketService.create_ticket(1, ticket_data, db_session)
    assert ticket.subject == "Test"
```

### Frontend Testing (Jest/React Testing Library)

```javascript
// src/components/__tests__/ChatBot.test.js
import { render, screen } from '@testing-library/react';
import ChatBot from '../pages/ChatBot';

test('renders chatbot component', () => {
  render(<ChatBot />);
  expect(screen.getByText('AI ChatBot')).toBeInTheDocument();
});
```

## Common Tasks

### Adding a Database Migration

```python
# After modifying models, update database:
from app.core.database import engine, Base

# Drop and recreate tables (development only!)
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

# Alternatively, use Alembic for production migrations
```

### Adding Environment Variables

1. Update `.env.example` with new variable
2. Add to `app/core/config.py`
3. Document in QUICKSTART.md

### Debugging

**Backend:**
```python
import logging

logger = logging.getLogger(__name__)

logger.debug("Debug message")
logger.info("Info message")
logger.error("Error message")
```

**Frontend:**
```javascript
// Use browser DevTools console
console.log('Debug:', value);
console.error('Error:', error);

// Use React DevTools extension
```

## Performance Optimization

### Backend
- Use query optimization (select_in_load)
- Implement caching for frequently accessed data
- Use pagination for large datasets
- Profile with cProfile

### Frontend
- Lazy load components with React.lazy()
- Implement virtualization for large lists
- Use React.memo for expensive components
- Optimize images and assets

## Security Best Practices

1. **Input Validation**: Always validate user input on both frontend and backend
2. **CORS**: Configure CORS properly - restrict origins
3. **Authentication**: Implement proper JWT handling
4. **Secrets**: Never commit secrets, use .env files
5. **HTTPS**: Use HTTPS in production
6. **SQL Injection**: Use parameterized queries (SQLAlchemy does this)
7. **XSS Prevention**: React escapes content by default

## Deployment

See [QUICKSTART.md](./QUICKSTART.md) for Docker deployment instructions.

### Production Checklist

- [ ] Set `DEBUG=False`
- [ ] Update SECRET_KEY to random string
- [ ] Configure proper CORS origins
- [ ] Set up proper database backups
- [ ] Enable HTTPS
- [ ] Configure proper logging
- [ ] Set up error monitoring (Sentry)
- [ ] Run security checks
- [ ] Load test the application

## Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [Material-UI Documentation](https://mui.com/)
- [PEP 8 Style Guide](https://pep8.org/)
- [JavaScript Style Guide](https://airbnb.io/javascript/)

## Getting Help

1. Check existing issues in the repository
2. Review API documentation at `/docs`
3. Check error messages carefully
4. Use debugging tools (browser DevTools, Python debugger)
5. Create an issue with detailed information
