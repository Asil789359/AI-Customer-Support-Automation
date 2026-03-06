"""Call summary schemas"""

from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class CallSummaryCreate(BaseModel):
    call_transcript: str
    ticket_id: Optional[int] = None
    duration_seconds: Optional[int] = None
    language: str = "en"

class CallSummaryRead(BaseModel):
    id: int
    user_id: int
    ticket_id: Optional[int] = None
    call_transcript: str
    summary: str
    sentiment: Optional[str] = None
    action_items: Optional[List[str]] = None
    duration_seconds: Optional[int] = None
    created_at: datetime
    
    class Config:
        from_attributes = True
