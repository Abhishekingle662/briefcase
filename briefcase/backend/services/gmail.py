import base64
import email.utils
from datetime import datetime, timedelta, timezone

from fastapi import HTTPException
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from models.brief import EmailData


class GmailService:
    SCOPES = ["https://www.googleapis.com/auth/gmail.readonly"]

    def __init__(self, access_token: str):
        self.credentials = Credentials(token=access_token)
        self.service = build("gmail", "v1", credentials=self.credentials)

    def fetch_recent_emails(self) -> list[EmailData]:
        try:
            since = datetime.now(timezone.utc) - timedelta(hours=24)
            query = f"after:{int(since.timestamp())}"

            results = (
                self.service.users()
                .messages()
                .list(userId="me", q=query, maxResults=50)
                .execute()
            )

            messages = results.get("messages", [])
            if not messages:
                return []

            emails: list[EmailData] = []
            for msg_ref in messages:
                msg = (
                    self.service.users()
                    .messages()
                    .get(
                        userId="me",
                        id=msg_ref["id"],
                        format="metadata",
                        metadataHeaders=["From", "Subject", "Date"],
                    )
                    .execute()
                )

                headers = {h["name"]: h["value"] for h in msg.get("payload", {}).get("headers", [])}

                from_header = headers.get("From", "Unknown")
                sender_name, sender_email = self._parse_from(from_header)

                emails.append(
                    EmailData(
                        sender_name=sender_name,
                        sender_email=sender_email,
                        subject=headers.get("Subject", "(no subject)"),
                        snippet=msg.get("snippet", ""),
                        date_received=headers.get("Date", ""),
                        thread_id=msg.get("threadId", ""),
                    )
                )

            return sorted(emails, key=lambda e: e.date_received, reverse=True)

        except HttpError as e:
            if e.resp.status in (401, 403):
                raise HTTPException(
                    status_code=401,
                    detail="Gmail access token is invalid or expired. Please re-authenticate.",
                )
            raise HTTPException(status_code=502, detail=f"Gmail API error: {e}")
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Failed to fetch emails: {e}")

    @staticmethod
    def _parse_from(from_header: str) -> tuple[str, str]:
        """Extract name and email from a From header like 'John Doe <john@example.com>'."""
        name, addr = email.utils.parseaddr(from_header)
        if not name:
            name = addr.split("@")[0] if addr else "Unknown"
        return name, addr
