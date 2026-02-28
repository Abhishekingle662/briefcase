import json
import os

import anthropic
from fastapi import HTTPException

from models.brief import ActionItem, ActionRequired, BriefSchema, EmailData

SYSTEM_PROMPT = """You are an intelligent email analyst. You will be given a list of emails from the last 24 hours. 
Analyze them and return a JSON object with exactly this structure:
{
  "summary": "A single paragraph (3-5 sentences) describing the state of the inbox in plain English. Be direct and specific. Mention the most important senders and themes.",
  "action_required": [array of emails needing a response or action, max 5, ordered by priority],
  "action_items": [array of concrete tasks extracted from email content, max 8]
}

For action_required items include: sender, subject, reason (why action is needed), priority (high/medium/low).
For action_items include: task (what needs to be done), deadline (explicit or inferred, null if none), source_email (subject of originating email).

Return ONLY valid JSON. No preamble. No explanation. No markdown."""

STRICT_RETRY_PROMPT = """Your previous response was not valid JSON. Return ONLY a raw JSON object (no markdown fences, no explanation) with this exact schema:
{
  "summary": "string",
  "action_required": [{"sender": "string", "subject": "string", "reason": "string", "priority": "high|medium|low"}],
  "action_items": [{"task": "string", "deadline": "string or null", "source_email": "string"}]
}"""


class ClaudeService:
    def __init__(self):
        self.client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

    def generate_brief(self, emails: list[EmailData]) -> dict:
        email_text = self._format_emails(emails)

        # First attempt
        response_text = self._call_claude(SYSTEM_PROMPT, email_text)
        parsed = self._try_parse(response_text)
        if parsed is not None:
            return parsed

        # Retry with stricter prompt
        retry_text = f"{STRICT_RETRY_PROMPT}\n\nEmails:\n{email_text}"
        response_text = self._call_claude(SYSTEM_PROMPT, retry_text)
        parsed = self._try_parse(response_text)
        if parsed is not None:
            return parsed

        raise HTTPException(
            status_code=502,
            detail="Failed to parse Claude response as valid JSON after retry.",
        )

    def _call_claude(self, system: str, user_content: str) -> str:
        response = self.client.messages.create(
            model="claude-sonnet-4-6",
            max_tokens=2048,
            system=system,
            messages=[{"role": "user", "content": user_content}],
        )
        return response.content[0].text

    def _format_emails(self, emails: list[EmailData]) -> str:
        lines = []
        for i, e in enumerate(emails, 1):
            lines.append(
                f"[{i}] From: {e.sender_name} <{e.sender_email}>\n"
                f"    Subject: {e.subject}\n"
                f"    Date: {e.date_received}\n"
                f"    Snippet: {e.snippet}\n"
            )
        return "\n".join(lines)

    @staticmethod
    def _try_parse(text: str) -> dict | None:
        # Strip markdown fences if present
        cleaned = text.strip()
        if cleaned.startswith("```"):
            lines = cleaned.split("\n")
            # Remove first and last lines (fences)
            lines = lines[1:]
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            cleaned = "\n".join(lines)

        try:
            return json.loads(cleaned)
        except (json.JSONDecodeError, ValueError):
            return None
