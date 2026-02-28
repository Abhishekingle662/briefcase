interface ActionCardProps {
  sender: string;
  subject: string;
  reason: string;
  priority: string;
}

const priorityColors: Record<string, string> = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#6b7280",
};

const priorityBadgeStyles: Record<string, string> = {
  high: "bg-red-500/10 text-red-500",
  medium: "bg-amber-500/10 text-amber-500",
  low: "bg-gray-500/10 text-gray-500",
};

export default function ActionCard({
  sender,
  subject,
  reason,
  priority,
}: ActionCardProps) {
  const borderColor = priorityColors[priority] || priorityColors.low;
  const badgeStyle = priorityBadgeStyles[priority] || priorityBadgeStyles.low;

  return (
    <div
      className="rounded-lg border border-border bg-card p-5"
      style={{ borderLeftWidth: "3px", borderLeftColor: borderColor }}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">{sender}</span>
        <span
          className={`rounded px-2 py-0.5 text-[11px] font-medium uppercase ${badgeStyle}`}
        >
          {priority}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-gray-300">{subject}</p>
      <p className="mt-1.5 text-xs italic text-gray-500">{reason}</p>
    </div>
  );
}
