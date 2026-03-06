"""User schemas"""

from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    company: Optional[str] = None

class UserRead(BaseModel):
    id: int
    email: str
    full_name: str
    company: Optional[str] = None
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
