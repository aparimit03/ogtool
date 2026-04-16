import Header from './components/Header';
import MetricCards from './components/MetricCards';
import SentimentBars from './components/SentimentBars';
import SentimentTrend from './components/SentimentTrend';
import ThreadTable from './components/ThreadTable';
import ObjectionTracker from './components/ObjectionTracker';
import CommentBreakdown from './components/CommentBreakdown';
import Timeline from './components/Timeline';
import InsightsPanel from './components/InsightsPanel';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#EEE9FF' }}>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">

        {/* Row 1: Metric Cards */}
        <MetricCards />

        {/* Row 2: Sentiment Shift + Comment Breakdown side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3">
            <SentimentBars />
          </div>
          <div className="lg:col-span-2">
            <CommentBreakdown />
          </div>
        </div>

        {/* Row 3: Sentiment Trend full width */}
        <SentimentTrend />

        {/* Row 4: Objection Tracker full width */}
        <ObjectionTracker />

        {/* Row 5: Thread Table full width */}
        <ThreadTable />

        {/* Row 6: Timeline + Insights side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Timeline />
          <InsightsPanel />
        </div>

      </main>
    </div>
  );
}
