import { timeline } from '../data/mockData';

const CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

export default function Timeline() {
  return (
    <section style={CARD}>
      <p className="section-label">Campaign Timeline</p>
      <h2 className="text-lg font-bold text-gray-900 mb-6">4-Week Execution Plan</h2>
      <div className="relative">
        <div className="absolute left-5 top-5 bottom-5 w-0.5" style={{ background: 'rgba(139,92,246,0.1)' }} />
        <div className="flex flex-col gap-6">
          {timeline.map((item, i) => (
            <div key={i} className="flex gap-5 relative">
              <div
                className="relative z-10 w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold"
                style={item.status === 'done'
                  ? { background: '#22c55e', border: '2px solid #86efac', color: '#fff' }
                  : { background: '#fff', border: '2px solid rgba(139,92,246,0.2)', color: '#8B5CF6' }
                }
              >
                {item.status === 'done' ? '✓' : (i + 1)}
              </div>
              <div
                className="flex-1 rounded-xl p-4"
                style={item.status === 'done'
                  ? { background: '#f0fdf4', border: '1px solid #bbf7d0' }
                  : { background: '#F9F7FF', border: '1px solid rgba(139,92,246,0.1)' }
                }
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="text-sm font-bold" style={{ color: item.status === 'done' ? '#16a34a' : '#7c3aed' }}>
                    {item.week}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded font-medium"
                    style={item.status === 'done'
                      ? { background: '#dcfce7', color: '#16a34a' }
                      : { background: 'rgba(139,92,246,0.1)', color: '#7c3aed' }
                    }
                  >
                    {item.date}
                  </span>
                  {item.status === 'pending' && (
                    <span className="text-xs font-medium" style={{ color: '#8B5CF6' }}>Upcoming</span>
                  )}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: item.status === 'done' ? '#166534' : '#6b7280' }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
