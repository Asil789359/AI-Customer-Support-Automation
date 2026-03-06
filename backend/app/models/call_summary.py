"""Call summary model"""

from sqlalchemy import Column, String, Integer, DateTime, Text, ForeignKey, Float
from sqlalchemy.sql import func
from app.core.database import Base

class CallSummary(Base):
    __tablename__ = "call_summaries"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    ticket_id = Column(Integer, ForeignKey("tickets.id"), nullable=True)
    call_transcript = Column(Text, nullable=False)
    summary = Column(Text, nullable=False)
    sentiment = Column(String)  # positive, negative, neutral
    key_points = Column(Text)  # JSON stringified list
    action_items = Column(Text)  # JSON stringified list
    duration_seconds = Column(Integer)
    language = Column(String, default="en")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
