import { objections } from '../data/mockData';

const cardStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  overflow: 'hidden',
};

function StatusBadge({ status, text }) {
  const styles = {
    neutralized: { background: '#DCFCE7', color: '#16A34A' },
    addressed:   { background: '#DCFCE7', color: '#16A34A' },
    recurring:   { background: '#FEF3C7', color: '#B45309' },
    unaddressed: { background: '#FEE2E2', color: '#DC2626' },
  };
  return (
    <span
      className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
      style={styles[status] ?? styles.unaddressed}
    >
      {text}
    </span>
  );
}

export default function ObjectionTracker() {
  return (
    <section style={cardStyle}>
      <div className="px-6 pt-6 pb-4">
        <p className="section-label">Objection Tracker</p>
        <h2 className="text-lg font-bold text-gray-900">Reddit Objection Monitor</h2>
        <p className="text-sm text-gray-400 mt-1">
          Tracking recurring doubts in threads and how we're addressing them
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: '#F9F7FF', borderTop: '1px solid rgba(139,92,246,0.08)', borderBottom: '1px solid rgba(139,92,246,0.08)' }}>
              <th className="text-left px-6 py-3 w-[26%]" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Objection</th>
              <th className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Our Response Angle</th>
              <th className="text-left px-4 py-3 w-[13%]" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Thread</th>
              <th className="text-left px-4 py-3 w-[18%]" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {objections.map((row, i) => (
              <tr
                key={i}
                style={{
                  background: i % 2 === 0 ? '#FFFFFF' : '#F9F7FF',
                  borderBottom: i < objections.length - 1 ? '1px solid rgba(139,92,246,0.06)' : 'none',
                }}
              >
                <td className="px-6 py-4 align-top">
                  <span className="text-sm font-medium text-gray-800 italic">{row.objection}</span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="text-sm text-gray-600 leading-relaxed">{row.response}</span>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: '#F3F0FF', color: '#6D28D9', fontWeight: 500 }}>
                    {row.thread}
                  </span>
                </td>
                <td className="px-4 py-4 align-top">
                  <StatusBadge status={row.status} text={row.statusText} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
