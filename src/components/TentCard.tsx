import type { Tent } from '../types/tent';
import Sparkline from './Sparkline';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function daysAgo(date: Date): string {
  const d = Math.floor((Date.now() - date.getTime()) / MS_PER_DAY);
  if (d === 0) return 'Today';
  if (d === 1) return 'Yesterday';
  return `${d} days ago`;
}

function plantAge(addedAt: Date): number {
  return Math.floor((Date.now() - addedAt.getTime()) / MS_PER_DAY);
}

interface SensorCardProps {
  label: string;
  value: number;
  unit: string;
  history: number[];
  color: string;
}

function SensorCard({ label, value, unit, history, color }: SensorCardProps) {
  return (
    <div className="flex-1 min-w-0 rounded-lg p-3" style={{ background: 'var(--code-bg)' }}>
      <div className="mb-1">
        <span className="text-lg font-bold tabular-nums leading-none" style={{ color: 'var(--text-h)' }}>
          {value}
        </span>
        <span className="text-xs ml-0.5" style={{ color: 'var(--text)' }}>{unit}</span>
      </div>
      <div className="text-[11px] font-medium uppercase tracking-wider mb-2" style={{ color: 'var(--text)' }}>
        {label}
      </div>
      <Sparkline data={history} color={color} width={80} height={32} />
    </div>
  );
}

const PHASE_STYLE = {
  vegetative: {
    bg: 'rgba(34,197,94,0.12)',
    text: '#16a34a',
    border: 'rgba(34,197,94,0.3)',
  },
  flowering: {
    bg: 'rgba(249,115,22,0.12)',
    text: '#ea580c',
    border: 'rgba(249,115,22,0.3)',
  },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text)' }}>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="border-t" style={{ borderColor: 'var(--border)' }} />;
}

export default function TentCard({ tent }: { tent: Tent }) {
  const phase = PHASE_STYLE[tent.phase];
  const reservoirPct = Math.min(100, (tent.irrigation.availableLiters / tent.irrigation.reservoirLiters) * 100);

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
        <span className="text-base font-bold" style={{ color: 'var(--text-h)' }}>
          Tent #{tent.id}
        </span>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full capitalize"
          style={{ background: phase.bg, color: phase.text, border: `1px solid ${phase.border}` }}
        >
          {tent.phase}
        </span>
      </div>

      <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
        {/* Sensors */}
        <div className="px-5 py-4">
          <SectionLabel>Sensors · last 7 days</SectionLabel>
          <div className="grid grid-cols-3 gap-3">
            <SensorCard
              label="Temperature"
              value={tent.temperature.current}
              unit="°C"
              history={tent.temperature.history}
              color="#f97316"
            />
            <SensorCard
              label="Humidity"
              value={tent.humidity.current}
              unit="%"
              history={tent.humidity.history}
              color="#3b82f6"
            />
            <SensorCard
              label="VPD"
              value={tent.vpd.current}
              unit="kPa"
              history={tent.vpd.history}
              color="var(--accent)"
            />
          </div>
        </div>

        <Divider />

        {/* Plants */}
        <div className="px-5 py-4">
          <SectionLabel>Plants</SectionLabel>
          <div className="space-y-2">
            {tent.plants.map((plant) => (
              <div key={plant.id} className="flex items-center justify-between">
                <span className="text-sm" style={{ color: 'var(--text-h)' }}>{plant.name}</span>
                <span
                  className="text-xs tabular-nums px-2 py-0.5 rounded-full"
                  style={{ background: 'var(--code-bg)', color: 'var(--text)' }}
                >
                  Day {plantAge(plant.addedAt)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        {/* Lighting */}
        <div className="px-5 py-4">
          <SectionLabel>Lighting</SectionLabel>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <span className="font-bold" style={{ color: 'var(--text-h)' }}>{tent.lighting.watts}W</span>
              <span className="ml-1" style={{ color: 'var(--text)' }}>potency</span>
            </div>
            <div className="w-px h-4" style={{ background: 'var(--border)' }} />
            <div>
              <span className="font-bold" style={{ color: 'var(--text-h)' }}>{tent.lighting.photoperiod}</span>
              <span className="ml-1" style={{ color: 'var(--text)' }}>photoperiod</span>
            </div>
          </div>
        </div>

        <Divider />

        {/* Irrigation — soon */}
        <div className="px-5 py-4" style={{ opacity: 0.5 }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text)' }}>
              Irrigation
            </span>
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full"
              style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}
            >
              soon
            </span>
          </div>
          <div className="pointer-events-none select-none">
            <div className="flex gap-5 text-sm mb-3">
              <div>
                <div className="text-xs mb-0.5" style={{ color: 'var(--text)' }}>Last irrigation</div>
                <div className="font-semibold" style={{ color: 'var(--text-h)' }}>
                  {daysAgo(tent.irrigation.lastIrrigatedAt)}
                </div>
              </div>
              <div className="w-px self-stretch" style={{ background: 'var(--border)' }} />
              <div>
                <div className="text-xs mb-0.5" style={{ color: 'var(--text)' }}>Reservoir</div>
                <div className="font-semibold" style={{ color: 'var(--text-h)' }}>
                  {tent.irrigation.reservoirLiters}L
                </div>
              </div>
              <div className="w-px self-stretch" style={{ background: 'var(--border)' }} />
              <div>
                <div className="text-xs mb-0.5" style={{ color: 'var(--text)' }}>Available</div>
                <div className="font-semibold" style={{ color: 'var(--text-h)' }}>
                  {tent.irrigation.availableLiters}L
                </div>
              </div>
            </div>
            {/* Reservoir level bar */}
            <div className="h-1.5 rounded-full mb-3" style={{ background: 'var(--border)' }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${reservoirPct}%`, background: '#3b82f6' }}
              />
            </div>
            <button
              disabled
              className="w-full py-2 rounded-lg text-sm font-semibold cursor-not-allowed"
              style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}
            >
              Irrigate Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
