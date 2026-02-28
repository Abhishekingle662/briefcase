interface ActionItemData {
  task: string;
  deadline: string | null;
  source_email: string;
}

interface ActionItemsProps {
  items: ActionItemData[];
}

export default function ActionItems({ items }: ActionItemsProps) {
  return (
    <div className="space-y-1">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-3 rounded-md px-2 py-2.5">
          <div className="mt-0.5 h-4 w-4 shrink-0 rounded border border-border" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-300">{item.task}</p>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
              {item.deadline && <span>Due: {item.deadline}</span>}
              {item.deadline && <span>·</span>}
              <span className="truncate">From: {item.source_email}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
