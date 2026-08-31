import React, { useState } from 'react';
import { FeatureItem } from '../types';
import { FileText, Download, Copy, Check, Sparkles, RefreshCw, Layers } from 'lucide-react';

interface PrdExporterProps {
  features: FeatureItem[];
}

export const PrdExporter: React.FC<PrdExporterProps> = ({ features }) => {
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customAudience, setCustomAudience] = useState('Singles (Ages 25–38) experiencing swipe fatigue, seeking authentic values-based partnership.');
  const [customPace, setCustomPace] = useState('3 curated matches daily at 6:00 PM');
  const [customMonetization, setCustomMonetization] = useState('Premium compatibility breakdowns + Concierge date spot perks + Post-Match couples toolkit');

  const p0s = features.filter(f => f.currentPriority === 'P0_MUST');
  const p1s = features.filter(f => f.currentPriority === 'P1_FAST_FOLLOW');
  const p2s = features.filter(f => f.currentPriority === 'P2_SCALE');

  const defaultPrdContent = `# Aura — Intentional Dating Platform MVP
## Product Requirements Document (PRD) & Strategic Spec

---

### 1. Executive Summary & Vision
**Product Name**: Aura
**Primary Color Palette**: Light Purple (#7C3AED, #EDE9FE) & Crisp White (#FFFFFF)
**Core Mission**: Eradicate shallow, dopamine-optimized swiping in favor of authentic psychological and values-based compatibility matching.

**The Core Differentiator**: Moving away from "swipe more, see more" slot-machine addiction toward curated daily drops with transparent compatibility reasoning.

---

### 2. Target Market & ICP (Ideal Customer Profile)
- **Target Audience**: ${customAudience}
- **Market Pain Point**: Tinder, Bumble, and Hinge optimize for session duration and ad impressions. Over 84% of intentional singles report dating app fatigue, superficial ghosting, and decision paralysis.
- **Value Proposition**: 3–5 high-signal, psychologically evaluated matches per day with AI-generated compatibility narratives and progressive substance-first reveals.

---

### 3. Phased MVP Scope Matrix

#### Phase 1: MVP Must-Haves (P0 - Target Launch: Weeks 1–6)
${p0s.map(f => `1. **${f.name}** [${f.categoryLabel}]
   - *Problem Solved*: ${f.problemSolved}
   - *Strategic Rationale*: ${f.strategicRationale}
   - *Complexity*: ${f.effort} Effort | *Impact*: ${f.impact}
   - *Tracked Metric*: ${f.metricsToTrack.join(', ')}
`).join('\n')}

#### Phase 2: Fast-Follow Iteration (P1 - Target Launch: Weeks 7–10)
${p1s.map(f => `1. **${f.name}** [${f.categoryLabel}]
   - *Summary*: ${f.summary}
   - *Strategic Goal*: ${f.strategicRationale}
`).join('\n')}

#### Phase 3: Post-PMF Scale (P2 - Target Launch: Post-Series A / Liquidity)
${p2s.map(f => `1. **${f.name}** [${f.categoryLabel}]: ${f.summary}`).join('\n')}

---

### 4. Behavioral Risk Mitigation Plan
- **The Photo Blur Trap**: To avoid high churn (>60% drop-off seen in pure blind dating apps), Aura utilizes a progressive 3-stage reveal (Soft Vignette → Subtle Shadow → 100% Clarity after 3 messages).
- **Cold-Start Liquidity**: Single-metro launch with pre-registered localized cohorts (e.g. 500 vetted singles in San Francisco / Brooklyn).
- **Compulsive Usage**: Hard cap of ${customPace} with mindful pause prompts.

---

### 5. Metric Hierarchy & Business Model
- **North Star Metric**: Quality Conversation Ratio (% of matches achieving >8 balanced messages).
- **Secondary Metric**: 1st-to-2nd Date Progression Rate.
- **Monetization Model**: ${customMonetization}

---
*Generated with Aura Executive Product Strategist Suite.*
`;

  const [prdText, setPrdText] = useState(defaultPrdContent);

  const handleRegeneratePrd = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/export/prd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prioritizedFeatures: features,
          targetAudience: customAudience,
          launchPace: customPace,
          monetizationModel: customMonetization
        })
      });
      const data = await res.json();
      if (data.prdMarkdown) {
        setPrdText(data.prdMarkdown);
      }
    } catch (e) {
      console.error(e);
      setPrdText(defaultPrdContent);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prdText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([prdText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aura_Intentional_Dating_MVP_PRD.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FAF5FF] border border-[#DDD6FE] text-xs font-semibold text-[#6D28D9]">
            <FileText className="w-3.5 h-3.5" />
            <span>PRD & Investor Memo Synthesizer</span>
          </div>
          <h2 className="text-xl font-bold text-[#1E1B4B]">Export Production-Ready MVP Specification</h2>
          <p className="text-xs text-[#6B7280]">
            Export a comprehensive Product Requirements Document formatted for engineering teams, founders, and investors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#1E1B4B] border border-[#DDD6FE] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            {copied ? <Check className="w-4 h-4 text-[#059669]" /> : <Copy className="w-4 h-4 text-[#7C3AED]" />}
            <span>{copied ? 'Copied!' : 'Copy Markdown'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download .MD</span>
          </button>
        </div>
      </div>

      {/* Configuration Levers */}
      <div className="p-5 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-[#6D28D9]">
          PRD Parameters & Custom Assumptions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="font-bold text-[#1E1B4B] block mb-1">Target Audience & ICP</label>
            <input
              type="text"
              value={customAudience}
              onChange={(e) => setCustomAudience(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF8FF] border border-[#DDD6FE] text-[#1E1B4B] focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>

          <div>
            <label className="font-bold text-[#1E1B4B] block mb-1">Daily Matching Cadence</label>
            <input
              type="text"
              value={customPace}
              onChange={(e) => setCustomPace(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF8FF] border border-[#DDD6FE] text-[#1E1B4B] focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>

          <div>
            <label className="font-bold text-[#1E1B4B] block mb-1">Monetization Framework</label>
            <input
              type="text"
              value={customMonetization}
              onChange={(e) => setCustomMonetization(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF8FF] border border-[#DDD6FE] text-[#1E1B4B] focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            onClick={handleRegeneratePrd}
            disabled={isGenerating}
            className="px-4 py-2 bg-[#FAF5FF] hover:bg-[#EDE9FE] text-[#7C3AED] font-semibold text-xs rounded-xl border border-[#DDD6FE] transition-colors flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Synthesizing with Gemini...' : 'Re-Generate with Custom Parameters'}</span>
          </button>
        </div>
      </div>

      {/* Markdown Document Preview */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs font-mono text-xs text-[#374151] whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[600px] overflow-y-auto">
        {prdText}
      </div>

    </div>
  );
};
