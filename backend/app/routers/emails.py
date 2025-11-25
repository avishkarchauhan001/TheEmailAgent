from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Email

router = APIRouter(prefix="/emails", tags=["emails"])

@router.get("/")
def get_emails(db: Session = Depends(get_db)):
    return db.query(Email).all()

@router.get("/{email_id}")
def get_email(email_id: int, db: Session = Depends(get_db)):
    email = db.query(Email).filter(Email.id == email_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    return email

@router.post("/process")
def process_inbox(db: Session = Depends(get_db)):
    from app.services.email_processor import process_all_emails
    results = process_all_emails(db)
    return {"message": f"Processed {len(results)} emails", "processed_count": len(results)}
