import { threads } from '../data/mockData';

const cardStyle = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  overflow: 'hidden',
};

function StatusBadge({ status, text }) {
  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#DCFCE7', color: '#16A34A' }}>
        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#16A34A' }} />
        {text}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: '#EDE9FE', color: '#7C3AED' }}>
      🕐 {text}
    </span>
  );
}

export default function ThreadTable() {
  return (
    <section style={cardStyle}>
      <div className="px-6 pt-6 pb-4">
        <p className="section-label">Thread Activity</p>
        <h2 className="text-lg font-bold text-gray-900">4-Week Thread Plan</h2>
        <p className="text-sm text-gray-400 mt-1">One thread per week across target subreddits</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: '#F9F7FF', borderTop: '1px solid rgba(139,92,246,0.08)', borderBottom: '1px solid rgba(139,92,246,0.08)' }}>
              <th className="text-left px-6 py-3" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Thread Title</th>
              <th className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Subreddit</th>
              <th className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Date</th>
              <th className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {threads.map((thread, i) => (
              <tr
                key={i}
                style={{
                  background: i % 2 === 0 ? '#FFFFFF' : '#F9F7FF',
                  borderBottom: i < threads.length - 1 ? '1px solid rgba(139,92,246,0.06)' : 'none',
                }}
              >
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-800 italic">{thread.title}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: '#F3F0FF', color: '#6D28D9', fontWeight: 500 }}>
                    {thread.subreddit}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-gray-600 font-medium">{thread.date}</span>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={thread.status} text={thread.statusText} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
