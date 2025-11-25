from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import prompts, emails, agent

app = FastAPI(title="Email Productivity Agent API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prompts.router)
app.include_router(emails.router)
app.include_router(agent.router)

@app.on_event("startup")
def on_startup():
    from app.init_db import init_db
    init_db()

@app.get("/")
def read_root():
    return {"message": "Email Productivity Agent API is running"}
