"""Chat message schemas"""

from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ChatMessageCreate(BaseModel):
    content: str
    ticket_id: Optional[int] = None

class ChatMessageRead(BaseModel):
    id: int
    user_id: int
    ticket_id: Optional[int] = None
    role: str
    content: str
    sentiment: Optional[str] = None
    is_ai_generated: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
