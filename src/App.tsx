import React, { useState } from 'react';
import { INITIAL_FEATURES } from './data/featureCatalog';
import { FeatureItem, PriorityTier } from './types';
import { Header } from './components/Header';
import { PrioritizationMatrix } from './components/PrioritizationMatrix';
import { LivePrototypeSandbox } from './components/LivePrototypeSandbox';
import { AiStrategyAdvisor } from './components/AiStrategyAdvisor';
import { MetricsArchitectureView } from './components/MetricsArchitectureView';
import { PrdExporter } from './components/PrdExporter';
import { FeatureDetailModal } from './components/FeatureDetailModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'matrix' | 'sandbox' | 'advisor' | 'metrics' | 'prd'>('matrix');
  const [features, setFeatures] = useState<FeatureItem[]>(INITIAL_FEATURES);
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);

  // Update feature priority
  const handleUpdatePriority = (featureId: string, newPriority: PriorityTier) => {
    setFeatures(prev => prev.map(f => {
      if (f.id === featureId) {
        return { ...f, currentPriority: newPriority };
      }
      return f;
    }));
    if (selectedFeature && selectedFeature.id === featureId) {
      setSelectedFeature(prev => prev ? { ...prev, currentPriority: newPriority } : null);
    }
  };

  // Apply Presets
  const handleApplyPreset = (preset: 'lean' | 'recommended' | 'maximal') => {
    if (preset === 'lean') {
      // 4 core P0s
      const leanP0Ids = [
        'feat_values_onboarding',
        'feat_ai_compatibility_narrative',
        'feat_limited_daily_matches',
        'feat_ongoing_verification',
        'feat_pause_nudges'
      ];
      setFeatures(prev => prev.map(f => ({
        ...f,
        currentPriority: leanP0Ids.includes(f.id) ? 'P0_MUST' : 'P1_FAST_FOLLOW'
      })));
    } else if (preset === 'recommended') {
      // Strategist default
      setFeatures(INITIAL_FEATURES);
    } else if (preset === 'maximal') {
      // Promote all P0 and P1 to P0
      setFeatures(prev => prev.map(f => ({
        ...f,
        currentPriority: f.mvpRecommendation === 'P2_SCALE' ? 'P1_FAST_FOLLOW' : 'P0_MUST'
      })));
    }
  };

  const p0Count = features.filter(f => f.currentPriority === 'P0_MUST').length;
  const p1Count = features.filter(f => f.currentPriority === 'P1_FAST_FOLLOW').length;
  const p2Count = features.filter(f => f.currentPriority === 'P2_SCALE').length;

  return (
    <div className="min-h-screen bg-[#F9F5FF] text-[#1D2939] flex flex-col font-sans antialiased selection:bg-purple-100 selection:text-purple-900">
      
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        p0Count={p0Count}
        p1Count={p1Count}
        p2Count={p2Count}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'matrix' && (
          <PrioritizationMatrix
            features={features}
            onUpdatePriority={handleUpdatePriority}
            onSelectFeature={(feature) => setSelectedFeature(feature)}
            onApplyPreset={handleApplyPreset}
          />
        )}

        {activeTab === 'sandbox' && (
          <LivePrototypeSandbox />
        )}

        {activeTab === 'advisor' && (
          <AiStrategyAdvisor features={features} />
        )}

        {activeTab === 'metrics' && (
          <MetricsArchitectureView />
        )}

        {activeTab === 'prd' && (
          <PrdExporter features={features} />
        )}

      </main>

      {/* Feature Teardown Deep Dive Modal */}
      <FeatureDetailModal
        feature={selectedFeature}
        onClose={() => setSelectedFeature(null)}
        onUpdatePriority={handleUpdatePriority}
      />

      {/* Geometric Balance Footer */}
      <footer className="h-14 bg-white border-t border-purple-100 px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest gap-2">
        <div className="flex items-center gap-2">
          <span className="text-slate-900 font-extrabold">© Aura MVP</span>
          <span>•</span>
          <span className="text-purple-600">Geometric Balance Design Theme</span>
        </div>
        <span>Algorithm: Depth Over Dopamine</span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-slate-600">Secure &amp; Verified Sandbox</span>
        </div>
      </footer>

    </div>
  );
}
