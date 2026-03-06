"""Call summarization API routes"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.call_summary_service import CallSummaryService
from app.schemas.call_summary import CallSummaryCreate, CallSummaryRead

router = APIRouter()

@router.post("", response_model=CallSummaryRead)
async def create_call_summary(
    summary_data: CallSummaryCreate,
    db: Session = Depends(get_db)
):
    """Create call summary from transcript"""
    # TODO: Get current user ID from auth
    user_id = 1  # Placeholder
    return await CallSummaryService.create_summary(user_id, summary_data, db)

@router.get("/{summary_id}")
async def get_call_summary(
    summary_id: int,
    db: Session = Depends(get_db)
):
    """Get call summary details"""
    from app.models.call_summary import CallSummary
    return db.query(CallSummary).filter(CallSummary.id == summary_id).first()

@router.post("/analyze")
async def analyze_transcript(summary_data: CallSummaryCreate):
    """Analyze call transcript"""
    summary = await CallSummaryService.generate_summary_from_transcript(summary_data.call_transcript)
    key_points = await CallSummaryService.extract_key_points(summary_data.call_transcript)
    action_items = await CallSummaryService.extract_action_items(summary_data.call_transcript)
    sentiment = await CallSummaryService.analyze_sentiment(summary_data.call_transcript)
    
    return {
        "summary": summary,
        "key_points": key_points,
        "action_items": action_items,
        "sentiment": sentiment
    }
