interface InboxSummaryProps {
  summary: string;
}

export default function InboxSummary({ summary }: InboxSummaryProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <p className="text-[15px] leading-relaxed text-gray-300">{summary}</p>
    </div>
  );
}
