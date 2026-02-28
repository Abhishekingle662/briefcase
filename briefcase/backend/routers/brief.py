from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from models.brief import (
    ActionItem,
    ActionRequired,
    BriefSchema,
    GenerateBriefRequest,
)
from services.claude import ClaudeService
from services.gmail import GmailService

router = APIRouter()


@router.post("/api/generate-brief", response_model=BriefSchema)
async def generate_brief(request: GenerateBriefRequest):
    # Fetch emails from Gmail
    gmail = GmailService(request.gmail_access_token)
    emails = gmail.fetch_recent_emails()

    if not emails:
        return BriefSchema(
            summary="No emails received in the last 24 hours. Your inbox is clear.",
            action_required=[],
            action_items=[],
            email_count=0,
            generated_at=datetime.now(timezone.utc).isoformat(),
        )

    # Generate brief via Claude
    claude = ClaudeService()
    raw = claude.generate_brief(emails)

    # Validate and construct response
    try:
        action_required = [
            ActionRequired(**item) for item in raw.get("action_required", [])
        ]
        action_items = [
            ActionItem(**item) for item in raw.get("action_items", [])
        ]

        return BriefSchema(
            summary=raw.get("summary", ""),
            action_required=action_required,
            action_items=action_items,
            email_count=len(emails),
            generated_at=datetime.now(timezone.utc).isoformat(),
        )
    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"Failed to validate brief data: {e}",
        )
