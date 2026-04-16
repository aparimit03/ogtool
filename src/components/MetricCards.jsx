import { metricCards } from '../data/mockData';

const CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

const HERO_CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 0 0 3px rgba(34,197,94,0.15), 0 0 24px 6px rgba(34,197,94,0.18), 0 2px 12px rgba(100,80,180,0.08)',
  padding: '24px',
};

function DeltaBadge({ text, color }) {
  const isPositive = text.startsWith('↑');
  const isNegative = text.startsWith('↓');
  let style;
  if (isPositive) {
    style = { background: '#DCFCE7', color: '#16A34A', fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600, display: 'inline-block' };
  } else if (isNegative) {
    style = { background: '#FEE2E2', color: '#DC2626', fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600, display: 'inline-block' };
  } else {
    style = { background: '#F3F4F6', color: '#6B7280', fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 600, display: 'inline-block' };
  }
  return <span style={style}>{text}</span>;
}

function MetricCard({ label, value, sub, color, icon, isHero }) {
  const isGreen = color === 'green';
  const cardStyle = isHero ? HERO_CARD : CARD;

  return (
    <div className="flex flex-col gap-2 transition-shadow" style={cardStyle}>
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8B5CF6' }}>
          {label}
        </span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-4xl font-bold tracking-tight" style={{ color: isGreen ? '#16a34a' : '#7c3aed' }}>
        {value}
      </div>
      <DeltaBadge text={sub} color={isGreen ? 'positive' : 'neutral'} />
    </div>
  );
}

export default function MetricCards() {
  return (
    <section>
      <p className="section-label">Campaign Overview</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metricCards.map((card) => (
          <MetricCard
            key={card.label}
            {...card}
            isHero={card.label === 'Sentiment (thread)'}
          />
        ))}
      </div>
    </section>
  );
}
