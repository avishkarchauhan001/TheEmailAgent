from sqlalchemy import Column, Integer, String, Boolean, Text, JSON
from .database import Base

class Email(Base):
    __tablename__ = "emails"

    id = Column(Integer, primary_key=True, index=True)
    sender = Column(String, index=True)
    subject = Column(String)
    body = Column(Text)
    timestamp = Column(String) # ISO format
    is_read = Column(Boolean, default=False)
    
    # Analysis fields
    category = Column(String, nullable=True)
    action_items = Column(JSON, nullable=True) # List of dicts
    suggested_reply = Column(Text, nullable=True)

class Prompt(Base):
    __tablename__ = "prompts"

    key = Column(String, primary_key=True, index=True) # e.g., "categorization"
    template = Column(Text)
    description = Column(String)
