from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Prompt
from pydantic import BaseModel

router = APIRouter(prefix="/prompts", tags=["prompts"])

class PromptUpdate(BaseModel):
    template: str

@router.get("/")
def get_prompts(db: Session = Depends(get_db)):
    return db.query(Prompt).all()

@router.put("/{key}")
def update_prompt(key: str, prompt_update: PromptUpdate, db: Session = Depends(get_db)):
    db_prompt = db.query(Prompt).filter(Prompt.key == key).first()
    if not db_prompt:
        raise HTTPException(status_code=404, detail="Prompt not found")
    db_prompt.template = prompt_update.template
    db.commit()
    db.refresh(db_prompt)
    return db_prompt
