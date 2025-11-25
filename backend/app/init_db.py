import json
import os
import sys

# Add parent directory to path to allow imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database import engine, SessionLocal, Base
from app.models import Email, Prompt

def init_db():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Load Mock Emails
    if db.query(Email).count() == 0:
        print("Loading mock emails...")
        try:
            with open("data/mock_inbox.json", "r") as f:
                emails_data = json.load(f)
                for email_data in emails_data:
                    # Remove id to let DB handle it, or keep it if we want fixed IDs
                    # email_data.pop('id', None) 
                    email = Email(**email_data)
                    db.add(email)
            print("Loaded mock emails.")
        except FileNotFoundError:
            print("Error: data/mock_inbox.json not found.")
    else:
        print("Emails already exist.")

    # Load Default Prompts
    default_prompts = [
        {
            "key": "categorization",
            "template": "Categorize emails into: Important, Newsletter, Spam, To-Do. To-Do emails must include a direct request requiring user action.",
            "description": "Determines the category of the email."
        },
        {
            "key": "action_items",
            "template": "Extract tasks from the email. Respond in JSON: [{ \"task\": \"...\", \"deadline\": \"...\" }].",
            "description": "Extracts actionable tasks from the email body."
        },
        {
            "key": "auto_reply",
            "template": "If an email is a meeting request, draft a polite reply asking for an agenda.",
            "description": "Generates a draft reply based on context."
        }
    ]

    for prompt_data in default_prompts:
        if not db.query(Prompt).filter(Prompt.key == prompt_data["key"]).first():
            prompt = Prompt(**prompt_data)
            db.add(prompt)
            print(f"Loaded prompt: {prompt_data['key']}")
    
    print("Committing changes...")
    db.commit()
    db.close()
    print("Database initialization complete.")

if __name__ == "__main__":
    init_db()
