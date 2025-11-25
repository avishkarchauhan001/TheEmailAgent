import json
from sqlalchemy.orm import Session
from app.models import Email, Prompt
from app.services.llm_service import llm_service

def process_email(db: Session, email_id: int):
    email = db.query(Email).filter(Email.id == email_id).first()
    if not email:
        return None

    print(f"Processing email {email.id}...")

    # 1. Categorization
    cat_prompt = db.query(Prompt).filter(Prompt.key == "categorization").first()
    if cat_prompt:
        try:
            category = llm_service.generate_completion(cat_prompt.template, email.body)
            # Simple cleanup if LLM is chatty
            # Assume the prompt asks for a single word or short phrase
            cleaned_category = category.strip().split('\n')[0].replace("Category:", "").strip()
            # Remove punctuation
            cleaned_category = cleaned_category.strip(".,")
            email.category = cleaned_category
        except Exception as e:
            print(f"Categorization failed: {e}")

    # 2. Action Items
    action_prompt = db.query(Prompt).filter(Prompt.key == "action_items").first()
    if action_prompt:
        try:
            actions_response = llm_service.generate_completion(action_prompt.template, email.body)
            # Try to find JSON in the response if it's wrapped in markdown
            json_str = actions_response
            if "```json" in actions_response:
                json_str = actions_response.split("```json")[1].split("```")[0]
            elif "```" in actions_response:
                json_str = actions_response.split("```")[1].split("```")[0]
            
            email.action_items = json.loads(json_str)
        except Exception as e:
            print(f"Action extraction failed: {e}")
            # Optional: store raw response for debugging
            # email.action_items = [{"error": "Failed to parse JSON", "raw": actions_response}]

    db.commit()
    db.refresh(email)
    return email

def process_all_emails(db: Session):
    # Process emails that haven't been categorized yet
    emails = db.query(Email).filter(Email.category == None).all() 
    results = []
    for email in emails:
        try:
            results.append(process_email(db, email.id))
        except Exception as e:
            print(f"Error processing email {email.id}: {e}")
    return results
