import { Link } from 'react-router';
import type { Tent } from '../types/tent';

interface Props {
  tents: Tent[];
}

const PHASE_STYLE = {
  vegetative: { bg: 'rgba(34,197,94,0.12)', text: '#16a34a', border: 'rgba(34,197,94,0.3)' },
  flowering:  { bg: 'rgba(249,115,22,0.12)', text: '#ea580c', border: 'rgba(249,115,22,0.3)' },
};

export default function TentsSummaryCard({ tents }: Props) {
  const totalPlants = tents.reduce((sum, t) => sum + t.plants.length, 0);
  const byPhase = tents.reduce<Record<string, number>>((acc, t) => {
    acc[t.phase] = (acc[t.phase] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div
      className="rounded-xl border"
      style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
        <span className="text-sm font-medium uppercase tracking-widest" style={{ color: 'var(--text)' }}>
          Tents
        </span>
        <Link
          to="/tents"
          className="flex items-center gap-1 text-xs font-semibold no-underline transition-opacity hover:opacity-70"
          style={{ color: 'var(--accent)' }}
        >
          View all
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Aggregate stats */}
      <div className="flex items-center gap-4 px-5 py-3 border-b text-sm" style={{ borderColor: 'var(--border)' }}>
        <span style={{ color: 'var(--text-h)' }}>
          <span className="font-bold">{totalPlants}</span>
          <span className="ml-1" style={{ color: 'var(--text)' }}>plant{totalPlants !== 1 ? 's' : ''}</span>
        </span>
        {Object.entries(byPhase).map(([phase, count]) => (
          <span key={phase} style={{ color: 'var(--text)' }}>
            <span className="font-semibold" style={{ color: PHASE_STYLE[phase as keyof typeof PHASE_STYLE]?.text }}>
              {count}
            </span>
            {' '}{phase}
          </span>
        ))}
      </div>

      {/* Tent rows */}
      <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
        {tents.map((tent) => {
          const phase = PHASE_STYLE[tent.phase];
          return (
            <div key={tent.id} className="flex items-center gap-3 px-5 py-3">
              <span className="text-sm font-bold w-8 shrink-0" style={{ color: 'var(--text-h)' }}>
                #{tent.id}
              </span>
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full capitalize shrink-0"
                style={{ background: phase.bg, color: phase.text, border: `1px solid ${phase.border}` }}
              >
                {tent.phase}
              </span>
              <div className="flex items-center gap-3 ml-auto text-xs tabular-nums">
                <span title="Temperature" style={{ color: '#f97316' }}>
                  {tent.temperature.current}°C
                </span>
                <span className="w-px h-3" style={{ background: 'var(--border)', display: 'inline-block' }} />
                <span title="Humidity" style={{ color: '#3b82f6' }}>
                  {tent.humidity.current}%
                </span>
                <span className="w-px h-3" style={{ background: 'var(--border)', display: 'inline-block' }} />
                <span title="VPD" style={{ color: 'var(--accent)' }}>
                  {tent.vpd.current} kPa
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
