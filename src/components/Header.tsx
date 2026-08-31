import React from 'react';
import { Sparkles, Layers, PlayCircle, BotMessageSquare, FileText, BarChart3 } from 'lucide-react';

interface HeaderProps {
  activeTab: 'matrix' | 'sandbox' | 'advisor' | 'metrics' | 'prd';
  setActiveTab: (tab: 'matrix' | 'sandbox' | 'advisor' | 'metrics' | 'prd') => void;
  p0Count: number;
  p1Count: number;
  p2Count: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  p0Count,
  p1Count,
  p2Count
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand: Geometric Balance style */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center shadow-xs">
              <div className="w-3.5 h-3.5 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-purple-900">Aura</span>
                <span className="bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider hidden sm:inline-block">
                  MVP Strategy
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden md:block">Smarter matching over shallow swiping</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              id="tab-btn-matrix"
              onClick={() => setActiveTab('matrix')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'matrix'
                  ? 'bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-4 h-4 text-purple-600" />
              <span>Prioritization Matrix</span>
              <span className="ml-0.5 text-[10px] px-1.5 py-0.2 rounded-full bg-purple-100 text-purple-700 font-bold">
                {p0Count} P0
              </span>
            </button>

            <button
              id="tab-btn-sandbox"
              onClick={() => setActiveTab('sandbox')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'sandbox'
                  ? 'bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
            >
              <PlayCircle className="w-4 h-4 text-purple-600" />
              <span>Prototype</span>
              <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-purple-600 text-white font-black">
                Live
              </span>
            </button>

            <button
              id="tab-btn-advisor"
              onClick={() => setActiveTab('advisor')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'advisor'
                  ? 'bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
            >
              <BotMessageSquare className="w-4 h-4 text-purple-600" />
              <span className="hidden md:inline">Strategy Co-Pilot</span>
              <span className="md:hidden">Advisor</span>
            </button>

            <button
              id="tab-btn-metrics"
              onClick={() => setActiveTab('metrics')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all hidden lg:flex ${
                activeTab === 'metrics'
                  ? 'bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-purple-600" />
              <span>Architecture</span>
            </button>

            <button
              id="tab-btn-prd"
              onClick={() => setActiveTab('prd')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'prd'
                  ? 'bg-purple-50 text-purple-700 border border-purple-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-4 h-4 text-purple-600" />
              <span>PRD</span>
            </button>
          </nav>

          {/* Right Status Badge */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Mode</span>
              <span className="text-xs font-bold text-purple-700">Long-term Connection</span>
            </div>
            <div className="w-8 h-8 bg-slate-200 rounded-full border-2 border-white shadow-xs overflow-hidden">
              <div className="w-full h-full bg-gradient-to-tr from-purple-200 to-purple-400"></div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
