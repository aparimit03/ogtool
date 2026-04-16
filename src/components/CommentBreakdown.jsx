import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { commentBreakdown } from '../data/mockData';

const CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={700}>
      {`${pct}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div style={{ background: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(100,80,180,0.15)', padding: '10px 16px', fontSize: 13 }}>
        <p style={{ fontWeight: 600, color: '#374151', margin: '0 0 2px' }}>{d.name}</p>
        <p style={{ color: '#6b7280', margin: 0 }}>{d.value} comments ({d.pct}%)</p>
      </div>
    );
  }
  return null;
};

export default function CommentBreakdown() {
  return (
    <section style={CARD}>
      <p className="section-label">Comment Breakdown</p>
      <h2 className="text-lg font-bold text-gray-900 mb-1">Thread #1 Comment Sentiment</h2>
      <p className="text-sm text-gray-400 mb-6">18 total comments on "Is Foodieclub actually legit?"</p>

      <div className="flex flex-col items-center">
        {/* Chart with center label via absolute positioning */}
        <div style={{ position: 'relative', width: '100%', height: 280 }}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={commentBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={120}
                innerRadius={65}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {commentBreakdown.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label — absolutely positioned over the donut hole */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a2e', lineHeight: 1 }}>18</div>
            <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>comments</div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 w-full max-w-xs mt-1">
          {commentBreakdown.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-600">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-800">{item.value}</span>
                <span className="text-xs text-gray-400 w-10 text-right">({item.pct}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
