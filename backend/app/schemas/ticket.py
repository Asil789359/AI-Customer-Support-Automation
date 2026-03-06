"""Ticket schemas"""

from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class TicketCreate(BaseModel):
    subject: str
    description: str
    priority: str = "medium"
    category: Optional[str] = None

class TicketUpdate(BaseModel):
    subject: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    category: Optional[str] = None

class TicketRead(BaseModel):
    id: int
    user_id: int
    subject: str
    description: str
    status: str
    priority: str
    category: Optional[str] = None
    ai_summary: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
