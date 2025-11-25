# Email Productivity Agent

A prompt-driven intelligent email agent built with React, FastAPI, and OpenRouter.

## Features
- **Inbox Ingestion**: Loads mock emails into a local database.
- **Prompt-Driven Architecture**: All agent behaviors (categorization, extraction, drafting) are controlled by editable prompts.
- **Email Processing**: Automatically categorizes emails and extracts action items.
- **Agent Chat**: Chat with your inbox to summarize emails or ask questions.
- **Draft Generation**: Auto-generate replies based on context and user instructions.

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- OpenRouter API Key

### Backend Setup
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Initialize the database:
   ```bash
   python -m app.init_db
   ```
4. Set your OpenRouter API Key:
   - **Windows (PowerShell)**: `$env:OPENROUTER_API_KEY="your_key_here"`
   - **Linux/Mac**: `export OPENROUTER_API_KEY="your_key_here"`
   
   *Note: You can also create a `.env` file in `backend/` with `OPENROUTER_API_KEY=your_key_here` if you install `python-dotenv` and load it.*

5. Run the server:
   ```bash
   python -m uvicorn app.main:app --reload --port 8000
   ```

### Frontend Setup
1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage
1. **Load Inbox**: The mock inbox is loaded automatically on DB init.
2. **Process Emails**: Click "Process Inbox" on the main page to categorize emails and extract tasks.
3. **Configure Prompts**: Go to "Brain" tab to edit the system prompts.
4. **Agent Chat**: Go to "Agent" tab to chat with your emails.
5. **Draft Reply**: Click on an email in the Inbox to view details and generate a draft.
