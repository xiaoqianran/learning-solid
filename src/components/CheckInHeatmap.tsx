import { lastNDays } from "@/lib/daily";
import { cn } from "@/lib/utils";

export function CheckInHeatmap({
  checkIns,
  days = 28,
}: {
  checkIns: string[];
  days?: number;
}) {
  const keys = lastNDays(days);
  const set = new Set(checkIns);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs text-muted">
        <span>近 {days} 天打卡</span>
        <span className="font-mono tabular-nums">
          {keys.filter((k) => set.has(k)).length}/{days}
        </span>
      </div>
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${Math.min(days, 14)}, minmax(0, 1fr))` }}
      >
        {keys.map((k) => {
          const on = set.has(k);
          return (
            <div
              key={k}
              title={k}
              className={cn(
                "aspect-square rounded-sm",
                on ? "bg-primary" : "bg-surface-3",
              )}
            />
          );
        })}
      </div>
      <p className="mt-2 text-[10px] text-subtle">悬停格子可看日期</p>
    </div>
  );
}
