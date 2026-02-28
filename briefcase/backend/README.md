# Briefcase — Backend

FastAPI service that fetches Gmail emails and generates an AI brief using Claude.

## Setup

1. Copy `.env.example` to `.env` and fill in values:
   - `ANTHROPIC_API_KEY` — from [Anthropic console](https://console.anthropic.com)
   - `GOOGLE_CLIENT_ID` — from Google Cloud Console (OAuth 2.0 credentials)
   - `GOOGLE_CLIENT_SECRET` — from Google Cloud Console
   - `FRONTEND_URL` — frontend origin for CORS (default: `http://localhost:3000`)

2. Install and run:
   ```
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

3. Health check: `GET /health`

## API

### POST /api/generate-brief

Request:
```json
{ "gmail_access_token": "ya29...." }
```

Response: `BriefSchema` with `summary`, `action_required`, `action_items`, `email_count`, `generated_at`.

## Deployment

Deploy to Railway. The `railway.toml` config is included. Set environment variables in the Railway dashboard.
