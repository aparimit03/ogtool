import { insights } from '../data/mockData';

const CARD_GREEN = {
  background: '#f0fdf4',
  borderRadius: '16px',
  border: '1px solid #bbf7d0',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

const CARD_PURPLE = {
  background: '#F9F7FF',
  borderRadius: '16px',
  border: '1px solid rgba(139,92,246,0.15)',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

export default function InsightsPanel() {
  return (
    <section>
      <p className="section-label">Weekly Insights</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* What's Working */}
        <div style={CARD_GREEN}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
            <h3 className="font-bold text-green-800 text-base">What's Working</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {insights.working.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-green-400 mt-0.5 flex-shrink-0 font-bold">→</span>
                <p className="text-sm text-green-800 leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Week 2 Focus */}
        <div style={CARD_PURPLE}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#8B5CF6' }}>
              <span className="text-white text-sm">→</span>
            </div>
            <h3 className="font-bold text-base" style={{ color: '#4c1d95' }}>Week 2 Focus</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {insights.nextWeek.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex-shrink-0 font-bold" style={{ color: '#8B5CF6' }}>→</span>
                <p className="text-sm leading-relaxed" style={{ color: '#4c1d95' }}>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
