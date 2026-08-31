import React from 'react';
import { FeatureItem, PriorityTier } from '../types';
import { X, CheckCircle2, AlertTriangle, ShieldAlert, Cpu, Sparkles, TrendingUp, Target, RefreshCw } from 'lucide-react';

interface FeatureDetailModalProps {
  feature: FeatureItem | null;
  onClose: () => void;
  onUpdatePriority: (featureId: string, newPriority: PriorityTier) => void;
}

export const FeatureDetailModal: React.FC<FeatureDetailModalProps> = ({
  feature,
  onClose,
  onUpdatePriority
}) => {
  if (!feature) return null;

  const getPriorityBadge = (p: PriorityTier) => {
    switch (p) {
      case 'P0_MUST':
        return <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#EDE9FE] text-[#6D28D9] border border-[#DDD6FE]">P0: MVP Must-Have</span>;
      case 'P1_FAST_FOLLOW':
        return <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]">P1: Fast Follow</span>;
      case 'P2_SCALE':
        return <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]">P2: Post-PMF Scale</span>;
      case 'PARKED':
        return <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#F3F4F6] text-[#4B5563] border border-[#E5E7EB]">Parked / Out of Scope</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B4B]/40 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-xl border border-[#E9D5FF] flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-6 bg-[#FAF5FF] border-b border-[#E9D5FF] flex items-start justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#7C3AED] border border-[#DDD6FE]">
                {feature.categoryLabel}
              </span>
              {getPriorityBadge(feature.currentPriority)}
            </div>
            <h2 className="text-xl font-bold text-[#1E1B4B]">{feature.name}</h2>
            <p className="text-sm text-[#4B5563]">{feature.summary}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#1E1B4B] hover:bg-white transition-colors border border-transparent hover:border-[#DDD6FE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#374151]">
          
          {/* Priority Controls */}
          <div className="bg-[#FAF8FF] p-4 rounded-xl border border-[#E9D5FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#6D28D9]">Current MVP Status</span>
              <p className="text-xs text-[#6B7280]">Adjust this feature's allocation in your active roadmap</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['P0_MUST', 'P1_FAST_FOLLOW', 'P2_SCALE', 'PARKED'] as PriorityTier[]).map((tier) => (
                <button
                  key={tier}
                  onClick={() => onUpdatePriority(feature.id, tier)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    feature.currentPriority === tier
                      ? 'bg-[#7C3AED] text-white shadow-xs'
                      : 'bg-white text-[#4B5563] border border-[#E5E7EB] hover:border-[#DDD6FE] hover:text-[#1E1B4B]'
                  }`}
                >
                  {tier === 'P0_MUST' && 'P0 (Must)'}
                  {tier === 'P1_FAST_FOLLOW' && 'P1 (Fast Follow)'}
                  {tier === 'P2_SCALE' && 'P2 (Scale)'}
                  {tier === 'PARKED' && 'Park'}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column: Problem & Strategic Rationale */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FAF5FF] p-4 rounded-xl border border-[#E9D5FF]/70">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-[#7C3AED]" />
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#6D28D9]">The Core Problem Solved</h4>
              </div>
              <p className="text-xs leading-relaxed text-[#374151]">{feature.problemSolved}</p>
            </div>

            <div className="bg-[#FAF5FF] p-4 rounded-xl border border-[#E9D5FF]/70">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#7C3AED]" />
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#6D28D9]">Strategic Rationale</h4>
              </div>
              <p className="text-xs leading-relaxed text-[#374151]">{feature.strategicRationale}</p>
            </div>
          </div>

          {/* Defensibility: Why Tinder Can't Copy Easily */}
          <div className="p-4 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE]">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-[#7C3AED]" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#6D28D9]">Defensibility / Why Tinder & Bumble Can't Copy</h4>
            </div>
            <p className="text-xs leading-relaxed text-[#4C1D95] font-medium">{feature.whyTinderCantCopyEasily}</p>
          </div>

          {/* RICE Score Card */}
          <div className="p-4 rounded-xl bg-white border border-[#E9D5FF] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E1B4B]">RICE Prioritization Breakdown</h4>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#EDE9FE] text-[#6D28D9]">
                RICE Score: {feature.riceScore.calculatedScore.toFixed(1)}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 rounded-lg bg-[#FAF5FF] border border-[#E9D5FF]">
                <span className="block text-[10px] text-[#6B7280] uppercase">Reach</span>
                <span className="font-bold text-[#1E1B4B]">{feature.riceScore.reach}/10</span>
              </div>
              <div className="p-2 rounded-lg bg-[#FAF5FF] border border-[#E9D5FF]">
                <span className="block text-[10px] text-[#6B7280] uppercase">Impact</span>
                <span className="font-bold text-[#1E1B4B]">{feature.riceScore.impact}/5</span>
              </div>
              <div className="p-2 rounded-lg bg-[#FAF5FF] border border-[#E9D5FF]">
                <span className="block text-[10px] text-[#6B7280] uppercase">Confidence</span>
                <span className="font-bold text-[#1E1B4B]">{(feature.riceScore.confidence * 100).toFixed(0)}%</span>
              </div>
              <div className="p-2 rounded-lg bg-[#FAF5FF] border border-[#E9D5FF]">
                <span className="block text-[10px] text-[#6B7280] uppercase">Effort</span>
                <span className="font-bold text-[#1E1B4B]">{feature.effort}</span>
              </div>
            </div>
          </div>

          {/* Risks & Countermeasures */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E1B4B] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              Behavioral Risks & Strategist Countermeasures
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] space-y-1.5">
                <span className="text-xs font-bold text-[#92400E] flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Pitfalls / Churn Traps
                </span>
                <ul className="space-y-1">
                  {feature.risksAndPitfalls.map((risk, idx) => (
                    <li key={idx} className="text-xs text-[#78350F] flex items-start gap-1.5">
                      <span className="text-[#D97706]">•</span>
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1.5">
                <span className="text-xs font-bold text-[#065F46] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Countermeasure Solutions
                </span>
                <ul className="space-y-1">
                  {feature.countermeasures.map((cm, idx) => (
                    <li key={idx} className="text-xs text-[#064E3B] flex items-start gap-1.5">
                      <span className="text-[#059669]">✓</span>
                      <span>{cm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Complexity & Tracked Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
            <div>
              <span className="block text-xs font-bold text-[#6D28D9] flex items-center gap-1.5 mb-1">
                <Cpu className="w-3.5 h-3.5" /> Technical Architecture
              </span>
              <p className="text-xs text-[#4B5563]">{feature.technicalComplexity}</p>
            </div>
            <div>
              <span className="block text-xs font-bold text-[#6D28D9] flex items-center gap-1.5 mb-1">
                <RefreshCw className="w-3.5 h-3.5" /> Validation Metrics
              </span>
              <ul className="space-y-0.5">
                {feature.metricsToTrack.map((metric, idx) => (
                  <li key={idx} className="text-xs text-[#4B5563] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF5FF] border-t border-[#E9D5FF] flex items-center justify-between">
          <span className="text-xs text-[#6B7280]">
            Strategist Recommendation: <strong>{feature.mvpRecommendation.replace('_', ' ')}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold rounded-xl transition-colors shadow-xs"
          >
            Done Reviewing
          </button>
        </div>

      </div>
    </div>
  );
};
