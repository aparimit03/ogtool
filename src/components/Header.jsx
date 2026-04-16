import { campaignMeta } from '../data/mockData';

export default function Header() {
  return (
    <header className="bg-white sticky top-0 z-10" style={{ borderBottom: '1px solid rgba(139, 92, 246, 0.15)', boxShadow: '0 2px 12px rgba(100,80,180,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #5b21b6)' }}>
              <span className="text-white font-bold text-sm">OG</span>
            </div>
            <span className="font-bold text-gray-900 text-lg tracking-tight">OGTool</span>
          </div>
          <div className="w-px h-6 bg-gray-200" />
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">
              FoodieClub — Campaign Report
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">
              Pilot started {campaignMeta.pilotStart} · r/san_francisco · r/bayarea
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-white" style={{ background: '#8B5CF6', borderRadius: '20px', padding: '4px 14px' }}>
            Week 1 of 4
          </span>
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">Report date</p>
            <p className="text-sm font-semibold text-gray-700">{campaignMeta.reportDate}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
