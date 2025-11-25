from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from app.database import get_db
from app.models import Email, Prompt
from app.services.llm_service import llm_service
import json

router = APIRouter(prefix="/agent", tags=["agent"])

from typing import Optional

class ChatRequest(BaseModel):
    query: str
    email_id: Optional[int] = None

class DraftRequest(BaseModel):
    email_id: int
    instructions: Optional[str] = None

@router.post("/chat")
def chat_agent(request: ChatRequest, db: Session = Depends(get_db)):
    context = ""
    if request.email_id:
        email = db.query(Email).filter(Email.id == request.email_id).first()
        if email:
            context = f"Email Context:\nSender: {email.sender}\nSubject: {email.subject}\nBody: {email.body}\n"
    
    system_prompt = "You are a helpful email productivity assistant. Answer the user's questions based on the provided email context."
    
    try:
        response = llm_service.generate_completion(system_prompt, f"{context}\nUser: {request.query}")
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/draft")
def generate_draft(request: DraftRequest, db: Session = Depends(get_db)):
    email = db.query(Email).filter(Email.id == request.email_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    
    auto_reply_prompt = db.query(Prompt).filter(Prompt.key == "auto_reply").first()
    template = auto_reply_prompt.template if auto_reply_prompt else "Draft a polite reply."
    
    user_instructions = request.instructions or "Draft a reply."
    
    system_prompt = f"You are an email drafting assistant. {template}"
    user_content = f"Original Email:\nSender: {email.sender}\nSubject: {email.subject}\nBody: {email.body}\n\nInstructions: {user_instructions}\n\nPlease generate a JSON response with 'subject' and 'body' fields."
    
    try:
        response = llm_service.generate_completion(system_prompt, user_content)
        
        # Try to parse JSON
        draft = {}
        json_str = response
        if "```json" in response:
            json_str = response.split("```json")[1].split("```")[0]
        elif "```" in response:
            json_str = response.split("```")[1].split("```")[0]
        
        try:
            draft = json.loads(json_str)
        except:
            # Fallback if not valid JSON
            draft = {"subject": f"Re: {email.subject}", "body": response}
            
        return draft
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
