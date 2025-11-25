# Deployment Guide (No Docker Account Required)

Since you want to deploy without Docker, the best approach is to deploy the **Backend** and **Frontend** separately on free cloud hosting platforms.

## Part 1: Deploy Backend (Render.com)
Render is excellent for Python/FastAPI apps.

1.  **Sign up/Login** to [Render.com](https://render.com) using your GitHub account.
2.  Click **"New +"** -> **"Web Service"**.
3.  Select your repository: `TheEmailAgent`.
4.  **Configure the Service**:
    *   **Name**: `oceanai-backend` (or similar)
    *   **Root Directory**: `backend` (Important!)
    *   **Runtime**: `Python 3`
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5.  **Environment Variables** (Scroll down to "Advanced"):
    *   Key: `OPENROUTER_API_KEY`
    *   Value: `your_actual_api_key_here`
    *   Key: `PYTHON_VERSION`
    *   Value: `3.9.0` (Optional, helps ensure compatibility)
6.  Click **"Create Web Service"**.
7.  **Wait**: It will take a few minutes. Once done, copy the **Service URL** (e.g., `https://oceanai-backend.onrender.com`).

## Part 2: Deploy Frontend (Vercel)
Vercel is the standard for React/Vite apps.

1.  **Sign up/Login** to [Vercel.com](https://vercel.com) using GitHub.
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your repository: `TheEmailAgent`.
4.  **Configure the Project**:
    *   **Framework Preset**: Vite (should be auto-detected).
    *   **Root Directory**: Click "Edit" and select `frontend`.
5.  **Environment Variables**:
    *   Key: `VITE_API_URL`
    *   Value: The **Backend Service URL** you copied from Render (e.g., `https://oceanai-backend.onrender.com`). **Do not add a trailing slash.**
6.  Click **Deploy**.

## Part 3: Final Check
1.  Open your new Vercel URL (e.g., `https://the-email-agent.vercel.app`).
2.  The app should load.
3.  Click "Process Inbox" or try the Chat Agent to verify it can talk to the backend.
