import React, { useState, useMemo } from 'react';
import { FeatureItem, PriorityTier, FeatureCategory } from '../types';
import { 
  Sparkles, 
  Layers, 
  Grid2X2, 
  TableProperties, 
  SlidersHorizontal, 
  ArrowUpDown, 
  CheckCircle2, 
  ShieldCheck, 
  HeartHandshake, 
  Zap, 
  HelpCircle,
  Eye,
  Info
} from 'lucide-react';

interface PrioritizationMatrixProps {
  features: FeatureItem[];
  onUpdatePriority: (featureId: string, newPriority: PriorityTier) => void;
  onSelectFeature: (feature: FeatureItem) => void;
  onApplyPreset: (preset: 'lean' | 'recommended' | 'maximal') => void;
}

export const PrioritizationMatrix: React.FC<PrioritizationMatrixProps> = ({
  features,
  onUpdatePriority,
  onSelectFeature,
  onApplyPreset,
}) => {
  const [activeView, setActiveView] = useState<'kanban' | 'matrix2x2' | 'table'>('kanban');
  const [selectedCategory, setSelectedCategory] = useState<FeatureCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered features
  const filteredFeatures = useMemo(() => {
    return features.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [features, selectedCategory, searchQuery]);

  // Priority group buckets
  const p0Items = useMemo(() => filteredFeatures.filter(f => f.currentPriority === 'P0_MUST'), [filteredFeatures]);
  const p1Items = useMemo(() => filteredFeatures.filter(f => f.currentPriority === 'P1_FAST_FOLLOW'), [filteredFeatures]);
  const p2Items = useMemo(() => filteredFeatures.filter(f => f.currentPriority === 'P2_SCALE'), [filteredFeatures]);
  const parkedItems = useMemo(() => filteredFeatures.filter(f => f.currentPriority === 'PARKED'), [filteredFeatures]);

  // Overall counts
  const totalP0 = features.filter(f => f.currentPriority === 'P0_MUST').length;
  const totalP1 = features.filter(f => f.currentPriority === 'P1_FAST_FOLLOW').length;
  const totalP2 = features.filter(f => f.currentPriority === 'P2_SCALE').length;

  const getCategoryIcon = (cat: FeatureCategory) => {
    switch (cat) {
      case 'compatibility': return <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />;
      case 'anti_swipe': return <Zap className="w-3.5 h-3.5 text-[#9333EA]" />;
      case 'trust_safety': return <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />;
      case 'post_match': return <HeartHandshake className="w-3.5 h-3.5 text-[#DB2777]" />;
      case 'anti_burnout': return <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Strategic Context & Quick Presets */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 relative overflow-hidden border-t-4 border-t-purple-600">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MVP Prioritization Framework</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Depth Over Dopamine: Strategic Feature Matrix
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Evaluating 14 prospective features across 5 intentional relationship vectors. Every feature is scored on RICE (Reach, Impact, Confidence, Effort) to achieve high retention without vanity swiping bloat.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 bg-[#F9F5FF] p-3 rounded-2xl border border-purple-100">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Presets:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onApplyPreset('lean')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:border-purple-600 hover:text-purple-600 transition-all shadow-xs"
                title="Ultra-focused 4-week launch (5 P0s)"
              >
                Lean 4-Wk
              </button>
              <button
                onClick={() => onApplyPreset('recommended')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 transition-all shadow-md shadow-purple-200"
                title="Strategist recommended balance (6 P0s, 5 P1s)"
              >
                Recommended
              </button>
              <button
                onClick={() => onApplyPreset('maximal')}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:border-purple-600 hover:text-purple-600 transition-all shadow-xs"
                title="Include fast-follows in initial build"
              >
                Full Vision
              </button>
            </div>
          </div>
        </div>

        {/* Metric Summary Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6 border-t border-purple-100">
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100/70">
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">MVP Launch (P0)</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-bold text-purple-600">{totalP0}</span>
              <span className="text-xs text-slate-500 font-medium">/ 14 Features</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100/70">
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Fast-Follows (P1)</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-bold text-slate-700">{totalP1}</span>
              <span className="text-xs text-slate-500 font-medium">V1.1 Iteration</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100/70">
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Time to Market</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-bold text-purple-600">4–6 Wks</span>
              <span className="text-xs text-slate-500 font-medium">Core Scope</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100/70">
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Differentiator</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-bold text-purple-600">94%</span>
              <span className="text-xs text-emerald-600 font-bold">Anti-Burnout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar: View Toggle, Filters, Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-purple-100 shadow-sm">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            All ({features.length})
          </button>
          <button
            onClick={() => setSelectedCategory('compatibility')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'compatibility'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            Compatibility (4)
          </button>
          <button
            onClick={() => setSelectedCategory('anti_swipe')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'anti_swipe'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            Anti-Swipe (3)
          </button>
          <button
            onClick={() => setSelectedCategory('trust_safety')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'trust_safety'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            Trust &amp; Safety (3)
          </button>
          <button
            onClick={() => setSelectedCategory('post_match')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'post_match'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            Post-Match (3)
          </button>
          <button
            onClick={() => setSelectedCategory('anti_burnout')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'anti_burnout'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                : 'bg-purple-50 text-slate-600 hover:bg-purple-100 hover:text-purple-900'
            }`}
          >
            Anti-Burnout (2)
          </button>
        </div>

        {/* Right side: Search & View Switcher */}
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3.5 py-2 text-xs rounded-xl bg-[#F9F5FF] border border-purple-200 text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-40 sm:w-56 font-medium"
          />

          <div className="flex items-center gap-1 bg-[#F9F5FF] p-1 rounded-xl border border-purple-100">
            <button
              onClick={() => setActiveView('kanban')}
              className={`p-2 rounded-lg text-xs transition-colors ${
                activeView === 'kanban' ? 'bg-white text-purple-600 shadow-xs font-bold' : 'text-slate-500 hover:text-purple-600'
              }`}
              title="Kanban Roadmap View"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('matrix2x2')}
              className={`p-2 rounded-lg text-xs transition-colors ${
                activeView === 'matrix2x2' ? 'bg-white text-purple-600 shadow-xs font-bold' : 'text-slate-500 hover:text-purple-600'
              }`}
              title="2x2 Effort vs Impact Matrix"
            >
              <Grid2X2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveView('table')}
              className={`p-2 rounded-lg text-xs transition-colors ${
                activeView === 'table' ? 'bg-white text-purple-600 shadow-xs font-bold' : 'text-slate-500 hover:text-purple-600'
              }`}
              title="RICE Table View"
            >
              <TableProperties className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* VIEW 1: KANBAN ROADMAP */}
      {activeView === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
          
          {/* Column 1: P0 MUST-HAVE */}
          <div className="bg-white p-5 rounded-3xl border border-purple-100 shadow-xl shadow-purple-500/5 space-y-4 border-t-4 border-t-purple-600">
            <div className="flex items-center justify-between pb-3 border-b border-purple-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                <h3 className="font-bold text-sm text-slate-900">P0: MVP Launch</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                {p0Items.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Non-negotiables to deliver the core intentional loop</p>

            <div className="space-y-3">
              {p0Items.map((item) => (
                <FeatureCard
                  key={item.id}
                  feature={item}
                  onSelect={() => onSelectFeature(item)}
                  onUpdatePriority={onUpdatePriority}
                />
              ))}
              {p0Items.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 border-2 border-dashed border-purple-100 rounded-2xl">
                  No P0 features in current filter
                </div>
              )}
            </div>
          </div>

          {/* Column 2: P1 FAST-FOLLOW */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 border-t-4 border-t-sky-500">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                <h3 className="font-bold text-sm text-slate-900">P1: Fast-Follow</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                {p1Items.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">V1.1 release directly following early retention validation</p>

            <div className="space-y-3">
              {p1Items.map((item) => (
                <FeatureCard
                  key={item.id}
                  feature={item}
                  onSelect={() => onSelectFeature(item)}
                  onUpdatePriority={onUpdatePriority}
                />
              ))}
              {p1Items.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
                  No P1 features in current filter
                </div>
              )}
            </div>
          </div>

          {/* Column 3: P2 SCALE / POST-PMF */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 border-t-4 border-t-amber-500">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <h3 className="font-bold text-sm text-slate-900">P2: Post-PMF Scale</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                {p2Items.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">High operational overhead or requires large network liquidity</p>

            <div className="space-y-3">
              {p2Items.map((item) => (
                <FeatureCard
                  key={item.id}
                  feature={item}
                  onSelect={() => onSelectFeature(item)}
                  onUpdatePriority={onUpdatePriority}
                />
              ))}
              {p2Items.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
                  No P2 features in current filter
                </div>
              )}
            </div>
          </div>

          {/* Column 4: PARKED */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 border-t-4 border-t-slate-400 opacity-90">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                <h3 className="font-bold text-sm text-slate-900">Parked Scope</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {parkedItems.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Features de-prioritized to protect team focus</p>

            <div className="space-y-3">
              {parkedItems.map((item) => (
                <FeatureCard
                  key={item.id}
                  feature={item}
                  onSelect={() => onSelectFeature(item)}
                  onUpdatePriority={onUpdatePriority}
                />
              ))}
              {parkedItems.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
                  No parked features
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: 2X2 EFFORT VS IMPACT MATRIX */}
      {activeView === 'matrix2x2' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-6 border-t-4 border-t-purple-600">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-lg text-slate-900">Effort vs. Impact 2x2 Matrix</h3>
              <p className="text-xs text-slate-500 font-medium">Spot MVP quick wins vs high-friction traps</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> P0 Must-Have</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> P1 Fast-Follow</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> P2 Scale</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Quadrant 1: High Impact, Low Effort (QUICK WINS - P0 GOLD) */}
            <div className="p-5 rounded-2xl bg-purple-50/70 border-2 border-purple-200 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-purple-200">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-purple-900">💎 Quick Wins (High Impact, Low Effort)</h4>
                  <p className="text-[11px] text-slate-500">Prime MVP candidates — maximum differentiation with minimal code</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 bg-white text-purple-700 rounded-full border border-purple-200">
                  P0 Sweet Spot
                </span>
              </div>
              <div className="space-y-2">
                {filteredFeatures.filter(f => (f.effort === 'LOW' || f.effort === 'MEDIUM') && (f.impact === 'TRANSFORMATIVE' || f.impact === 'HIGH' || f.impact === 'VERY_HIGH')).map(item => (
                  <MatrixItemCard key={item.id} feature={item} onSelect={onSelectFeature} />
                ))}
              </div>
            </div>

            {/* Quadrant 2: High Impact, High Effort (STRATEGIC MOATS) */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">🏗️ Strategic Moats (High Impact, High Effort)</h4>
                  <p className="text-[11px] text-slate-500">Valuable but complex — phase as P1 Fast-Follow or P2 Scale</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 bg-white text-slate-700 rounded-full border border-slate-200">
                  P1 / P2
                </span>
              </div>
              <div className="space-y-2">
                {filteredFeatures.filter(f => (f.effort === 'HIGH' || f.effort === 'VERY_HIGH') && (f.impact === 'TRANSFORMATIVE' || f.impact === 'HIGH' || f.impact === 'VERY_HIGH')).map(item => (
                  <MatrixItemCard key={item.id} feature={item} onSelect={onSelectFeature} />
                ))}
              </div>
            </div>

            {/* Quadrant 3: Low Impact, Low Effort (UTILITY FILLERS) */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-600">⚡ Utility Polish (Low Impact, Low Effort)</h4>
                  <p className="text-[11px] text-slate-500">Nice to have, easy to bundle if bandwidth permits</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 bg-white text-slate-600 rounded-full border border-slate-200">
                  Fillers
                </span>
              </div>
              <div className="space-y-2">
                {filteredFeatures.filter(f => (f.effort === 'LOW') && (f.impact === 'MODERATE')).map(item => (
                  <MatrixItemCard key={item.id} feature={item} onSelect={onSelectFeature} />
                ))}
                {filteredFeatures.filter(f => (f.effort === 'LOW') && (f.impact === 'MODERATE')).length === 0 && (
                  <p className="text-xs text-slate-400 py-3 text-center">None in this quadrant</p>
                )}
              </div>
            </div>

            {/* Quadrant 4: Low Impact, High Effort (TIME SINKS / RISKS) */}
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-amber-800">⚠️ High Risk / Time Sinks (Low/Med Impact, High Effort)</h4>
                  <p className="text-[11px] text-slate-500">Heavy operational friction — avoid in early MVP</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 bg-white text-amber-800 rounded-full border border-amber-200">
                  Defer
                </span>
              </div>
              <div className="space-y-2">
                {filteredFeatures.filter(f => (f.effort === 'HIGH' || f.effort === 'VERY_HIGH') && (f.impact === 'MODERATE' || f.impact === 'MEDIUM')).map(item => (
                  <MatrixItemCard key={item.id} feature={item} onSelect={onSelectFeature} />
                ))}
                {filteredFeatures.filter(f => (f.effort === 'HIGH' || f.effort === 'VERY_HIGH') && (f.impact === 'MODERATE' || f.impact === 'MEDIUM')).length === 0 && (
                  <p className="text-xs text-slate-400 py-3 text-center">None in this quadrant</p>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* VIEW 3: RICE SCORING TABLE */}
      {activeView === 'table' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 overflow-x-auto border-t-4 border-t-purple-600">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-lg text-slate-900">RICE Prioritization Ranking Table</h3>
              <p className="text-xs text-slate-500 font-medium">Formula: (Reach × Impact × Confidence) ÷ Effort = RICE Score</p>
            </div>
            <span className="text-xs text-purple-700 font-bold bg-purple-100 px-3 py-1.5 rounded-full">
              Sorted by RICE Score (High to Low)
            </span>
          </div>

          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-purple-100 bg-purple-50/50 text-slate-600">
                <th className="py-3.5 px-4 font-bold">Feature Name &amp; Category</th>
                <th className="py-3.5 px-2 font-bold text-center">Reach</th>
                <th className="py-3.5 px-2 font-bold text-center">Impact</th>
                <th className="py-3.5 px-2 font-bold text-center">Conf.</th>
                <th className="py-3.5 px-2 font-bold text-center">Effort</th>
                <th className="py-3.5 px-3 font-bold text-center text-purple-700">RICE Score</th>
                <th className="py-3.5 px-3 font-bold text-center">MVP Tier</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {[...filteredFeatures].sort((a, b) => b.riceScore.calculatedScore - a.riceScore.calculatedScore).map((item) => (
                <tr key={item.id} className="hover:bg-purple-50/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                      {getCategoryIcon(item.category)}
                      <span>{item.categoryLabel}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-900">{item.riceScore.reach}/10</td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-900">{item.riceScore.impact}/5</td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-900">{(item.riceScore.confidence * 100).toFixed(0)}%</td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-900">{item.effort}</td>
                  <td className="py-3.5 px-3 text-center">
                    <span className="font-extrabold text-sm px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700">
                      {item.riceScore.calculatedScore.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <select
                      value={item.currentPriority}
                      onChange={(e) => onUpdatePriority(item.id, e.target.value as PriorityTier)}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-purple-200 text-slate-900 focus:outline-hidden focus:border-purple-600"
                    >
                      <option value="P0_MUST">P0: Must-Have</option>
                      <option value="P1_FAST_FOLLOW">P1: Fast Follow</option>
                      <option value="P2_SCALE">P2: Scale</option>
                      <option value="PARKED">Parked</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onSelectFeature(item)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 transition-colors"
                    >
                      Deep Dive
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

// Feature Card inside Kanban View
interface FeatureCardProps {
  feature: FeatureItem;
  onSelect: () => void;
  onUpdatePriority: (featureId: string, newPriority: PriorityTier) => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, onSelect, onUpdatePriority }) => {
  return (
    <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-sm hover:shadow-md hover:border-purple-300 transition-all space-y-2.5 group">
      
      {/* Category & RICE Badge */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black uppercase tracking-widest text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
          {feature.categoryLabel.split(' ')[0]}
        </span>
        <span className="text-[10px] font-bold text-slate-400">
          RICE: <strong className="text-purple-600 font-extrabold">{feature.riceScore.calculatedScore.toFixed(1)}</strong>
        </span>
      </div>

      {/* Feature Name & Summary */}
      <div>
        <h4 className="font-bold text-xs text-slate-900 group-hover:text-purple-700 transition-colors leading-snug">
          {feature.name}
        </h4>
        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug font-medium">
          {feature.summary}
        </p>
      </div>

      {/* Effort & Impact tags */}
      <div className="flex items-center gap-1.5 pt-1 text-[10px] border-t border-purple-50">
        <span className="px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 font-medium border border-slate-100">
          Effort: <strong className="text-slate-900">{feature.effort}</strong>
        </span>
        <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-bold border border-purple-100">
          Impact: <strong className="text-purple-700">{feature.impact}</strong>
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={onSelect}
          className="text-[11px] font-bold text-purple-600 hover:text-purple-800 flex items-center gap-1 transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Teardown</span>
        </button>

        {/* Priority Quick Shift */}
        <select
          value={feature.currentPriority}
          onChange={(e) => onUpdatePriority(feature.id, e.target.value as PriorityTier)}
          className="text-[10px] font-bold bg-[#F9F5FF] border border-purple-200 rounded-lg px-2 py-1 text-slate-900 focus:outline-hidden focus:border-purple-600"
        >
          <option value="P0_MUST">P0</option>
          <option value="P1_FAST_FOLLOW">P1</option>
          <option value="P2_SCALE">P2</option>
          <option value="PARKED">Park</option>
        </select>
      </div>

    </div>
  );
};

// Sub-card for 2x2 Matrix
const MatrixItemCard: React.FC<{ feature: FeatureItem; onSelect: (f: FeatureItem) => void }> = ({ feature, onSelect }) => {
  const getBadgeColor = (p: PriorityTier) => {
    switch (p) {
      case 'P0_MUST': return 'bg-purple-600 text-white';
      case 'P1_FAST_FOLLOW': return 'bg-sky-500 text-white';
      case 'P2_SCALE': return 'bg-amber-500 text-white';
      default: return 'bg-slate-400 text-white';
    }
  };

  return (
    <div
      onClick={() => onSelect(feature)}
      className="p-3 rounded-xl bg-white border border-slate-200 hover:border-purple-600 transition-all cursor-pointer flex items-center justify-between gap-2 shadow-xs"
    >
      <div className="space-y-0.5">
        <span className="font-bold text-xs text-slate-900 block">{feature.name}</span>
        <span className="text-[10px] text-slate-500 font-medium">{feature.categoryLabel}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getBadgeColor(feature.currentPriority)}`}>
          {feature.currentPriority.replace('_', ' ')}
        </span>
      </div>
    </div>
  );
};
