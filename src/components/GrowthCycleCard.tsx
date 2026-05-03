import type { GrowthCycle } from "../types/growthCycle";

interface Props {
  cycle: GrowthCycle;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function GrowthCycleCard({ cycle }: Props) {
  const today = new Date();
  const daysElapsed = Math.max(0, Math.floor((today.getTime() - cycle.startDate.getTime()) / MS_PER_DAY));
  const totalDays = Math.floor((cycle.harvestDate.getTime() - cycle.startDate.getTime()) / MS_PER_DAY);
  const progressPct = Math.min(100, Math.max(0, (daysElapsed / totalDays) * 100));

  return (
    <div
      className="rounded-xl border p-5 sm:p-6"
      style={{ background: "var(--bg)", borderColor: "var(--border)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "var(--text)" }}>
          Current Growth Cycle
        </span>
        <span className="text-sm font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "var(--accent-bg)", color: "var(--accent)" }}>
          {cycle.name}
        </span>
      </div>

      {/* Highlights */}
      <div className="flex gap-6 mb-8">
        <div>
          <div className="text-3xl font-bold tabular-nums" style={{ color: "var(--text-h)" }}>
            {daysElapsed}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text)" }}>
            days elapsed
          </div>
        </div>
        <div className="w-px self-stretch" style={{ background: "var(--border)" }} />
        <div>
          <div className="text-3xl font-bold tabular-nums" style={{ color: "var(--text-h)" }}>
            {totalDays - daysElapsed}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text)" }}>
            days to harvest
          </div>
        </div>
        <div className="w-px self-stretch" style={{ background: "var(--border)" }} />
        <div>
          <div className="text-sm font-semibold" style={{ color: "var(--text-h)" }}>
            {formatDate(today)}
          </div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text)" }}>
            today
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative pt-2 pb-8">
        {/* Track */}
        <div className="h-1.5 rounded-full w-full" style={{ background: "var(--border)" }} />
        {/* Progress fill */}
        <div
          className="absolute top-2 left-0 h-1.5 rounded-full transition-all"
          style={{ width: `${progressPct}%`, background: "var(--accent)" }}
        />

        {/* Begin dot */}
        <div className="absolute top-0 left-0 flex flex-col items-center" style={{ transform: "translateX(-50%)" }}>
          <div className="w-5 h-5 rounded-full border-2" style={{ background: "var(--accent)", borderColor: "var(--accent)" }} />
          <div className="mt-2 text-center">
            <div className="text-xs font-semibold" style={{ color: "var(--text-h)" }}>Begin</div>
            <div className="text-xs" style={{ color: "var(--text)" }}>{formatDateShort(cycle.startDate)}</div>
          </div>
        </div>

        {/* Today dot */}
        <div
          className="absolute top-0 flex flex-col items-center"
          style={{ left: `${progressPct}%`, transform: "translateX(-50%)" }}
        >
          <div
            className="w-6 h-6 rounded-full border-2 ring-4 ring-offset-0"
            style={{
              background: "var(--accent)",
              borderColor: "var(--bg)",
              boxShadow: "0 0 0 3px var(--accent)",
            }}
          />
          <div className="mt-2 text-center whitespace-nowrap">
            <div className="text-xs font-semibold" style={{ color: "var(--accent)" }}>Today</div>
            <div className="text-xs" style={{ color: "var(--text)" }}>{formatDateShort(today)}</div>
          </div>
        </div>

        {/* Harvest dot */}
        <div className="absolute top-0 right-0 flex flex-col items-center" style={{ transform: "translateX(50%)" }}>
          <div
            className="w-5 h-5 rounded-full border-2"
            style={{
              background: progressPct >= 100 ? "var(--accent)" : "var(--bg)",
              borderColor: progressPct >= 100 ? "var(--accent)" : "var(--border)",
            }}
          />
          <div className="mt-2 text-center">
            <div className="text-xs font-semibold" style={{ color: "var(--text-h)" }}>Harvest</div>
            <div className="text-xs" style={{ color: "var(--text)" }}>{formatDateShort(cycle.harvestDate)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
