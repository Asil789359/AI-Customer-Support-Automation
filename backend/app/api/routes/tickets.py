"""Ticket API routes"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.ticket_service import TicketService
from app.schemas.ticket import TicketCreate, TicketUpdate, TicketRead
from typing import List

router = APIRouter()

@router.post("", response_model=TicketRead)
async def create_ticket(
    ticket_data: TicketCreate,
    db: Session = Depends(get_db)
):
    """Create a new support ticket"""
    # TODO: Get current user ID from auth
    user_id = 1  # Placeholder
    return await TicketService.create_ticket(user_id, ticket_data, db)

@router.get("/{ticket_id}", response_model=TicketRead)
async def get_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    """Get ticket details"""
    return await TicketService.get_ticket(ticket_id, db)

@router.put("/{ticket_id}", response_model=TicketRead)
async def update_ticket(
    ticket_id: int,
    ticket_data: TicketUpdate,
    db: Session = Depends(get_db)
):
    """Update ticket"""
    return await TicketService.update_ticket(ticket_id, ticket_data, db)

@router.get("")
async def list_tickets(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """List all tickets"""
    # TODO: Get current user ID from auth
    from app.models.ticket import Ticket
    tickets = db.query(Ticket).offset(skip).limit(limit).all()
    return tickets
