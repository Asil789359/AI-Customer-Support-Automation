"""Knowledge base schemas"""

from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class KnowledgeBaseCreate(BaseModel):
    title: str
    content: str
    category: Optional[str] = None
    tags: Optional[str] = None

class KnowledgeBaseRead(BaseModel):
    id: int
    user_id: int
    title: str
    content: str
    category: Optional[str] = None
    tags: Optional[str] = None
    is_published: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
