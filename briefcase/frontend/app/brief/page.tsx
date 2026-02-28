"use client";

import { useAuth } from "@clerk/nextjs";
import { useCallback, useEffect, useState } from "react";
import BriefSkeleton from "@/components/BriefSkeleton";
import InboxSummary from "@/components/InboxSummary";
import ActionCard from "@/components/ActionCard";
import ActionItems from "@/components/ActionItems";
import { generateBrief, type BriefData } from "@/lib/api";

export default function BriefPage() {
  const { getToken } = useAuth();
  const [brief, setBrief] = useState<BriefData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBrief = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const token = await getToken({ template: "oauth_google" });
      if (!token) {
        setError(
          "Unable to get Gmail access. Please ensure you signed in with Google and granted Gmail permissions."
        );
        setLoading(false);
        return;
      }

      const data = await generateBrief(token);
      setBrief(data);
    } catch (err: any) {
      setError(err.message || "Failed to generate brief. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    fetchBrief();
  }, [fetchBrief]);

  const formattedTime = brief
    ? new Date(brief.generated_at).toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "";

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      {loading ? (
        <BriefSkeleton />
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="mb-4 text-sm text-red-400">{error}</p>
          <button
            onClick={fetchBrief}
            className="rounded-lg border border-border px-4 py-2 text-sm text-gray-400 transition-colors hover:border-gray-500 hover:text-white"
          >
            Try Again
          </button>
        </div>
      ) : brief ? (
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-medium text-white">
              Your Morning Brief
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">{formattedTime}</span>
              <button
                onClick={fetchBrief}
                className="rounded-lg border border-border px-3 py-1.5 text-xs text-gray-400 transition-colors hover:border-gray-500 hover:text-white"
              >
                Regenerate
              </button>
            </div>
          </div>

          {/* Summary */}
          <InboxSummary summary={brief.summary} />

          {/* Action Required */}
          {brief.action_required.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <h2 className="text-xs uppercase tracking-widest text-gray-500">
                  Action Required
                </h2>
                <span className="rounded bg-card px-1.5 py-0.5 text-[10px] text-gray-500 border border-border">
                  {brief.action_required.length}
                </span>
              </div>
              {brief.action_required.map((item, i) => (
                <ActionCard
                  key={i}
                  sender={item.sender}
                  subject={item.subject}
                  reason={item.reason}
                  priority={item.priority}
                />
              ))}
            </div>
          )}

          {/* Action Items */}
          {brief.action_items.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <h2 className="text-xs uppercase tracking-widest text-gray-500">
                  Action Items
                </h2>
                <span className="rounded bg-card px-1.5 py-0.5 text-[10px] text-gray-500 border border-border">
                  {brief.action_items.length}
                </span>
              </div>
              <ActionItems items={brief.action_items} />
            </div>
          )}

          {/* Footer */}
          <p className="pt-4 text-center text-xs text-gray-600">
            Showing emails from the last 24 hours · {brief.email_count} emails
            analyzed
          </p>
        </div>
      ) : null}
    </div>
  );
}
