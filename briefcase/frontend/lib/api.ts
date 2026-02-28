const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface BriefData {
  summary: string;
  action_required: {
    sender: string;
    subject: string;
    reason: string;
    priority: string;
  }[];
  action_items: {
    task: string;
    deadline: string | null;
    source_email: string;
  }[];
  email_count: number;
  generated_at: string;
}

export async function generateBrief(gmailAccessToken: string): Promise<BriefData> {
  const response = await fetch(`${API_URL}/api/generate-brief`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ gmail_access_token: gmailAccessToken }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(error.detail || `Request failed with status ${response.status}`);
  }

  return response.json();
}
