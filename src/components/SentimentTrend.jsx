import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { sentimentTrend } from '../data/mockData';

const CARD = {
  background: '#ffffff',
  borderRadius: '16px',
  border: 'none',
  boxShadow: '0 2px 12px rgba(100, 80, 180, 0.08)',
  padding: '24px',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(100,80,180,0.15)', padding: '10px 16px', fontSize: 13 }}>
        <p style={{ fontWeight: 600, color: '#374151', marginBottom: 4 }}>{label}</p>
        {payload
          .filter((e) => e.value != null && e.dataKey !== 'actualFill')
          .map((entry) => (
            <p key={entry.name} style={{ color: entry.color, fontWeight: 500, margin: 0 }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
      </div>
    );
  }
  return null;
};

export default function SentimentTrend() {
  return (
    <section style={CARD}>
      <p className="section-label">Sentiment Trend</p>
      <h2 className="text-lg font-bold text-gray-900 mb-1">Positive Sentiment Over Time</h2>
      <p className="text-sm text-gray-400 mb-6">Actual vs. projected trajectory toward 75% target</p>
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={sentimentTrend} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
          <defs>
            <linearGradient id="actualGreenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" stopOpacity={0.10} />
              <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.07)" />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={{ stroke: 'rgba(139,92,246,0.1)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{value}</span>
            )}
          />
          <ReferenceLine
            y={75}
            stroke="#F59E0B"
            strokeDasharray="6 4"
            strokeWidth={2}
            label={{ value: 'Target 75%', position: 'insideTopRight', fill: '#D97706', fontSize: 11, fontWeight: 600 }}
          />
          {/* Gradient fill under actual line */}
          <Area
            type="monotone"
            dataKey="actual"
            stroke="none"
            fill="url(#actualGreenGradient)"
            connectNulls={false}
            dot={false}
            activeDot={false}
            legendType="none"
          />
          <Line
            type="monotone"
            dataKey="actual"
            name="Actual"
            stroke="#22C55E"
            strokeWidth={3}
            dot={{ r: 5, fill: '#ffffff', strokeWidth: 2, stroke: '#22C55E' }}
            activeDot={{ r: 7, fill: '#22C55E' }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="projected"
            name="Projected"
            stroke="#8B5CF6"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={{ r: 4, fill: '#ffffff', strokeWidth: 2, stroke: '#8B5CF6' }}
            activeDot={{ r: 6 }}
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </section>
  );
}
