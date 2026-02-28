export default function BriefSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-7 w-48 rounded bg-card animate-pulse-subtle" />
        <div className="h-5 w-32 rounded bg-card animate-pulse-subtle" />
      </div>

      {/* Summary skeleton */}
      <div className="rounded-lg border border-border bg-card p-6 space-y-3">
        <div className="h-4 w-full rounded bg-[#1a1a1a] animate-pulse-subtle" />
        <div className="h-4 w-5/6 rounded bg-[#1a1a1a] animate-pulse-subtle" />
        <div className="h-4 w-4/6 rounded bg-[#1a1a1a] animate-pulse-subtle" />
      </div>

      {/* Action Required section skeleton */}
      <div className="space-y-3">
        <div className="h-4 w-36 rounded bg-card animate-pulse-subtle" />
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-border bg-card p-5 space-y-2"
          >
            <div className="flex justify-between">
              <div className="h-4 w-32 rounded bg-[#1a1a1a] animate-pulse-subtle" />
              <div className="h-5 w-16 rounded bg-[#1a1a1a] animate-pulse-subtle" />
            </div>
            <div className="h-4 w-3/4 rounded bg-[#1a1a1a] animate-pulse-subtle" />
            <div className="h-3 w-2/3 rounded bg-[#1a1a1a] animate-pulse-subtle" />
          </div>
        ))}
      </div>

      {/* Action Items section skeleton */}
      <div className="space-y-3">
        <div className="h-4 w-28 rounded bg-card animate-pulse-subtle" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-start gap-3 py-2">
            <div className="mt-0.5 h-4 w-4 rounded border border-border animate-pulse-subtle" />
            <div className="flex-1 space-y-1">
              <div className="h-4 w-5/6 rounded bg-card animate-pulse-subtle" />
              <div className="h-3 w-1/3 rounded bg-card animate-pulse-subtle" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
