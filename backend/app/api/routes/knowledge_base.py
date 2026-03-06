"""Knowledge base API routes"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.knowledge_base_service import KnowledgeBaseService
from app.schemas.knowledge_base import KnowledgeBaseCreate, KnowledgeBaseRead
from pydantic import BaseModel

router = APIRouter()

class SearchQuery(BaseModel):
    query: str

@router.post("", response_model=KnowledgeBaseRead)
async def create_article(
    kb_data: KnowledgeBaseCreate,
    db: Session = Depends(get_db)
):
    """Create knowledge base article"""
    # TODO: Get current user ID from auth
    user_id = 1  # Placeholder
    return await KnowledgeBaseService.create_article(user_id, kb_data, db)

@router.post("/search")
async def search_articles(
    search: SearchQuery,
    db: Session = Depends(get_db)
):
    """Search knowledge base articles"""
    articles = await KnowledgeBaseService.search_articles(search.query, db)
    return {"results": articles}

@router.get("/ticket/{ticket_id}")
async def get_relevant_articles(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    """Get relevant articles for ticket"""
    # TODO: Get ticket description and find relevant articles
    articles = []
    return {"articles": articles}
