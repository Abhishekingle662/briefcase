from pydantic import BaseModel


class EmailData(BaseModel):
    sender_name: str
    sender_email: str
    subject: str
    snippet: str
    date_received: str
    thread_id: str


class ActionRequired(BaseModel):
    sender: str
    subject: str
    reason: str
    priority: str  # high, medium, low


class ActionItem(BaseModel):
    task: str
    deadline: str | None = None
    source_email: str


class BriefSchema(BaseModel):
    summary: str
    action_required: list[ActionRequired]
    action_items: list[ActionItem]
    email_count: int
    generated_at: str


class GenerateBriefRequest(BaseModel):
    gmail_access_token: str
