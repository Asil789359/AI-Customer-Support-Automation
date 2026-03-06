"""Chatbot API routes"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.chatbot_service import ChatbotService
from pydantic import BaseModel

router = APIRouter()

class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    sentiment: str

@router.post("", response_model=ChatResponse)
async def send_message(
    message: ChatMessage,
    db: Session = Depends(get_db)
):
    """Send message to chatbot and get AI response"""
    chatbot_service = ChatbotService()
    response = await chatbot_service.generate_response(message.message)
    sentiment = await chatbot_service.get_sentiment(message.message)
    
    return ChatResponse(response=response, sentiment=sentiment)

@router.post("/intent-classify")
async def classify_intent(message: ChatMessage):
    """Classify user intent"""
    chatbot_service = ChatbotService()
    intent = await chatbot_service.classify_intent(message.message)
    
    return {"intent": intent}
