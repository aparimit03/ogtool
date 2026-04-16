const CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

const LEGEND = [
  { color: '#F87171', label: 'Before OGTool' },
  { color: '#22C55E', label: 'Our gain' },
  { color: '#BBF7D0', label: 'Remaining to target', dashed: true },
];

// Percentages
const BASELINE = 24;
const WEEK1    = 52;
const TARGET   = 75;

// Zone widths as % of 100
const Z1 = BASELINE;           // 0 → 28  (red)
const Z2 = WEEK1 - BASELINE;   // 28 → 61 (green)
const Z3 = TARGET - WEEK1;     // 61 → 75 (dashed light green)
const Z4 = 100 - TARGET;       // 75 → 100 (gray)

const PINS = [
  {
    pct: BASELINE,
    topLabel: 'Baseline',
    bottomLabel: `${BASELINE}%`,
    topColor: '#94a3b8',
    bottomColor: '#374151',
    pinColor: '#F87171',
    hero: false,
  },
  {
    pct: WEEK1,
    topLabel: 'Week 1 ✦',
    bottomLabel: `${WEEK1}%`,
    topColor: '#16a34a',
    bottomColor: '#16a34a',
    pinColor: '#22C55E',
    hero: true,
  },
  {
    pct: TARGET,
    topLabel: 'Target',
    bottomLabel: `${TARGET}%`,
    topColor: '#94a3b8',
    bottomColor: '#94a3b8',
    pinColor: '#BBF7D0',
    hero: false,
  },
];

export default function SentimentBars() {
  return (
    <section style={CARD}>
      <p className="section-label">Sentiment Shift</p>
      <h2 className="text-lg font-bold text-gray-900 mb-1">Positive Sentiment Over Campaign</h2>
      <p className="text-sm text-gray-400 mb-5">
        Positive = comments expressing trust, intent to try, or personal endorsement
      </p>

      {/* Legend row */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
        {LEGEND.map((l) => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{
              display: 'inline-block',
              width: 12,
              height: 12,
              borderRadius: 3,
              background: l.dashed
                ? 'repeating-linear-gradient(90deg, #BBF7D0 0px, #BBF7D0 5px, #f0fdf4 5px, #f0fdf4 8px)'
                : l.color,
              border: l.dashed ? '1px solid #86efac' : 'none',
              flexShrink: 0,
            }} />
            <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 500 }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* Journey track */}
      <div style={{ position: 'relative', paddingTop: 52, paddingBottom: 4 }}>

        {/* Pin markers — absolutely positioned above the track */}
        {PINS.map((pin) => (
          <div
            key={pin.pct}
            style={{
              position: 'absolute',
              left: `${pin.pct}%`,
              top: 0,
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Labels */}
            <span style={{ fontSize: 10, color: pin.topColor, fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
              {pin.topLabel}
            </span>
            <span style={{
              fontSize: pin.hero ? 18 : 13,
              fontWeight: 700,
              color: pin.bottomColor,
              lineHeight: 1.2,
              marginBottom: 3,
            }}>
              {pin.bottomLabel}
            </span>
            {/* Connector line */}
            <div style={{ width: 2, height: 16, background: pin.pinColor, borderRadius: 2 }} />
          </div>
        ))}

        {/* Track bar — 4 zones side by side */}
        <div style={{ display: 'flex', height: 14 }}>
          {/* Zone 1: red, rounded left */}
          <div style={{
            width: `${Z1}%`,
            background: '#F87171',
            borderRadius: '999px 0 0 999px',
          }} />
          {/* Zone 2: green with glow */}
          <div style={{
            width: `${Z2}%`,
            background: '#22C55E',
            boxShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
            position: 'relative',
            zIndex: 1,
          }} />
          {/* Zone 3: dashed/striped light green */}
          <div style={{
            width: `${Z3}%`,
            background: 'repeating-linear-gradient(90deg, #BBF7D0 0px, #BBF7D0 8px, #f0fdf4 8px, #f0fdf4 12px)',
          }} />
          {/* Zone 4: gray track, rounded right */}
          <div style={{
            width: `${Z4}%`,
            background: '#F1F5F9',
            borderRadius: '0 999px 999px 0',
          }} />
        </div>
      </div>

      {/* Delta callout */}
      <div className="mt-6 pt-5 flex items-start gap-2" style={{ borderTop: '1px solid rgba(139,92,246,0.08)' }}>
        <span style={{ color: '#22C55E', marginTop: 2 }}>✓</span>
        <p className="text-sm text-gray-500">
          Week 1 sentiment of <strong className="text-gray-700">52%</strong> is{' '}
          <strong className="text-green-600">+28 percentage points</strong> above baseline — tracking well toward 75% month-end target.
        </p>
      </div>
    </section>
  );
}
