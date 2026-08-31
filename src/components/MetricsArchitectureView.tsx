import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ShieldAlert, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Database, 
  CheckCircle2, 
  ArrowRight,
  Workflow,
  Sparkles
} from 'lucide-react';

export const MetricsArchitectureView: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Overview Header */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs space-y-1">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FAF5FF] border border-[#DDD6FE] text-xs font-semibold text-[#6D28D9]">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Product Architecture & Metric Strategy</span>
        </div>
        <h2 className="text-xl font-bold text-[#1E1B4B]">Intentional Dating Metrics vs. Legacy Swiping Engines</h2>
        <p className="text-xs text-[#6B7280]">
          Moving away from vanity engagement metrics (daily swipes, screen time) to real-world relationship outcomes and low-churn retention.
        </p>
      </div>

      {/* Comparison: Legacy Swiping vs Aura Intentional Matching */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Legacy Swiping Model */}
        <div className="p-5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#FDE68A]">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#D97706]" />
              <h3 className="font-bold text-sm text-[#92400E]">Legacy Swiping Platforms (Tinder / Bumble)</h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#92400E] border border-[#FDE68A]">
              Engagement-Optimized
            </span>
          </div>

          <div className="space-y-2 text-xs text-[#78350F]">
            <div className="p-2.5 rounded-xl bg-white/80 border border-[#FDE68A]/60">
              <span className="font-bold block">Primary Optimization Target:</span>
              <span>Daily Active Swipes, Session Duration, In-App Ad Impressions, Boost Purchases.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/80 border border-[#FDE68A]/60">
              <span className="font-bold block">Matching Mechanism:</span>
              <span>Visual-only instant impulse + hidden ELO desirability rating.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/80 border border-[#FDE68A]/60">
              <span className="font-bold block">User Outcome:</span>
              <span>Decision fatigue, 90%+ ghosting, superficial objectification, burnout.</span>
            </div>
          </div>
        </div>

        {/* Aura Intentional Compatibility Model */}
        <div className="p-5 rounded-2xl bg-[#FAF5FF] border border-[#DDD6FE] space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#DDD6FE]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
              <h3 className="font-bold text-sm text-[#1E1B4B]">Aura Intentional Platform</h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#6D28D9] border border-[#DDD6FE]">
              Compatibility-Optimized
            </span>
          </div>

          <div className="space-y-2 text-xs text-[#374151]">
            <div className="p-2.5 rounded-xl bg-white border border-[#E9D5FF]">
              <span className="font-bold text-[#6D28D9] block">Primary Optimization Target:</span>
              <span>Quality Conversation Depth (&gt;8 messages), 1st-to-2nd Date Progression Ratio, Relationship NPS.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E9D5FF]">
              <span className="font-bold text-[#6D28D9] block">Matching Mechanism:</span>
              <span>Values intake + Attachment theory harmony + AI Compatibility & Friction narratives + 3 curated daily drops.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-[#E9D5FF]">
              <span className="font-bold text-[#6D28D9] block">User Outcome:</span>
              <span>High-trust connections, intentional pacing, low ghosting, mental wellness.</span>
            </div>
          </div>
        </div>

      </div>

      {/* Metric Hierarchy Tree */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs space-y-4">
        <h3 className="font-bold text-sm text-[#1E1B4B] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#7C3AED]" />
          Aura North Star & Guardrail Metric Hierarchy
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          {/* North Star */}
          <div className="p-4 rounded-xl bg-[#F5F3FF] border-2 border-[#DDD6FE] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D28D9] block">
              1. Primary North Star Metric
            </span>
            <h4 className="font-bold text-sm text-[#1E1B4B]">Quality Conversation Ratio (QCR)</h4>
            <p className="text-xs text-[#4B5563]">
              % of matches that reach at least 8 balanced messages without ghosting.
            </p>
            <span className="inline-block mt-1 font-bold text-xs px-2 py-0.5 rounded bg-white text-[#6D28D9] border border-[#DDD6FE]">
              Target: &gt;55% (vs Industry 14%)
            </span>
          </div>

          {/* Secondary Offline Metric */}
          <div className="p-4 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D28D9] block">
              2. Offline Outcome Metric
            </span>
            <h4 className="font-bold text-sm text-[#1E1B4B]">1st-to-2nd Date Progression</h4>
            <p className="text-xs text-[#4B5563]">
              % of first dates confirmed via post-date feedback where both parties express interest in meeting again.
            </p>
            <span className="inline-block mt-1 font-bold text-xs px-2 py-0.5 rounded bg-white text-[#6D28D9] border border-[#DDD6FE]">
              Target: &gt;42%
            </span>
          </div>

          {/* Guardrail Metric */}
          <div className="p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#92400E] block">
              3. Guardrail Health Metric
            </span>
            <h4 className="font-bold text-sm text-[#78350F]">Photo Reveal Churn Rate</h4>
            <p className="text-xs text-[#92400E]">
              % of matches dropped immediately upon the 3rd message photo unblur.
            </p>
            <span className="inline-block mt-1 font-bold text-xs px-2 py-0.5 rounded bg-white text-[#92400E] border border-[#FDE68A]">
              Guardrail Cap: &lt;16%
            </span>
          </div>

        </div>
      </div>

      {/* System Architecture Flow */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs space-y-4">
        <h3 className="font-bold text-sm text-[#1E1B4B] flex items-center gap-2">
          <Workflow className="w-4 h-4 text-[#7C3AED]" />
          Technical Data Flow & Architecture
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          
          <div className="p-3.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#6D28D9] font-bold">
              <Database className="w-4 h-4" />
              <span>1. Values Intake</span>
            </div>
            <p className="text-[#4B5563]">
              Conversational intake captures conflict style, ambition pace, and attachment framework into structured JSON vectors.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#6D28D9] font-bold">
              <Cpu className="w-4 h-4" />
              <span>2. Matching Engine</span>
            </div>
            <p className="text-[#4B5563]">
              Multi-factor scoring algorithm evaluates mutual values overlap + attachment co-regulation heuristics.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#6D28D9] font-bold">
              <Sparkles className="w-4 h-4" />
              <span>3. AI Narrative Generation</span>
            </div>
            <p className="text-[#4B5563]">
              Gemini Flash generates bespoke "Why You Click" & "Growth Friction" synthesis with cached prompts for sub-second latency.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#6D28D9] font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>4. Feedback Loop</span>
            </div>
            <p className="text-[#4B5563]">
              Post-date structured micro-survey feeds offline chemistry signals back into preference weights.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
