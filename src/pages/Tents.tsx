import TentCard from '../components/TentCard';
import { mockTents } from '../data/mockTents';

export default function Tents() {
  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-xl font-bold" style={{ color: 'var(--text-h)' }}>Tents</div>
          <div className="text-sm mt-0.5" style={{ color: 'var(--text)' }}>
            {mockTents.length} active tent{mockTents.length !== 1 ? 's' : ''}
          </div>
        </div>
        <button
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Tent
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {mockTents.map((tent) => (
          <TentCard key={tent.id} tent={tent} />
        ))}
      </div>
    </div>
  );
}
