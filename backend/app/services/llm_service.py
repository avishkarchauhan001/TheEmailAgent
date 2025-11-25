import os
import requests
import json
from fastapi import HTTPException
from dotenv import load_dotenv

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

class LLMService:
    def __init__(self, api_key: str = None):
        self.api_key = api_key or OPENROUTER_API_KEY
        if not self.api_key:
            print("Warning: OPENROUTER_API_KEY is not set.")

    def generate_completion(self, system_prompt: str, user_content: str, model: str = "openai/gpt-3.5-turbo"):
        if not self.api_key:
            raise HTTPException(status_code=500, detail="OpenRouter API Key not configured.")

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:3000", # Required by OpenRouter
            "X-Title": "Email Productivity Agent"
        }

        data = {
            "model": model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_content}
            ]
        }

        try:
            response = requests.post(OPENROUTER_URL, headers=headers, json=data)
            response.raise_for_status()
            result = response.json()
            return result["choices"][0]["message"]["content"]
        except Exception as e:
            print(f"LLM Error: {e}")
            raise HTTPException(status_code=502, detail=f"LLM Service Error: {str(e)}")

llm_service = LLMService()
