import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { keywordData } from '../data/mockData';

const cardStyle = {
  background: '#ffffff',
  borderRadius: '14px',
  border: '1px solid rgba(124, 58, 237, 0.08)',
  boxShadow: '0 2px 12px rgba(109, 40, 217, 0.07), 0 1px 3px rgba(0,0,0,0.04)',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#fff', border: '1px solid rgba(124,58,237,0.15)', borderRadius: '10px', boxShadow: '0 4px 16px rgba(109,40,217,0.1)', padding: '10px 14px', fontSize: 13 }}>
        <p style={{ fontWeight: 600, color: '#374151', marginBottom: 4 }}>{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color, fontWeight: 500, margin: 0 }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function KeywordChart() {
  return (
    <section className="p-6" style={cardStyle}>
      <p className="section-label">Keyword Performance</p>
      <h2 className="text-lg font-bold text-gray-900 mb-1">
        "is foodieclub legit san francisco"
      </h2>
      <p className="text-sm text-gray-400 mb-6">
        320 monthly searches · 0 Reddit presence before campaign
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={keywordData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          barCategoryGap="30%"
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.07)" vertical={false} />
          <XAxis
            dataKey="metric"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={{ stroke: 'rgba(124,58,237,0.1)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            width={35}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{value}</span>
            )}
          />
          <Bar
            dataKey="before"
            name="Before Campaign"
            fill="#c4b5fd"
            radius={[4, 4, 0, 0]}
            maxBarSize={60}
          />
          <Bar
            dataKey="after"
            name="After Week 1"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 pt-4 flex flex-wrap gap-4 text-sm" style={{ borderTop: '1px solid rgba(124,58,237,0.08)' }}>
        <div className="flex items-center gap-2 text-gray-500">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
          <span>1 Reddit post now appearing on Google p.2</span>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
          <span>Brand mentions up from 0 → 2 in target subreddits</span>
        </div>
      </div>
    </section>
  );
}
