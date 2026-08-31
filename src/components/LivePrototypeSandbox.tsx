import React, { useState } from 'react';
import { 
  DEMO_USER_PERSONA, 
  DEMO_MATCH_CANDIDATES 
} from '../data/featureCatalog';
import { UserPersona, CompatibilityResult } from '../types';
import { 
  Sparkles, 
  Heart, 
  X, 
  MessageCircle, 
  ShieldCheck, 
  Compass, 
  Coffee, 
  AlertCircle, 
  CheckCircle2, 
  Send, 
  Eye, 
  Sliders, 
  Calendar,
  Sparkle,
  Lock,
  Unlock,
  Bot
} from 'lucide-react';

export const LivePrototypeSandbox: React.FC = () => {
  // Navigation inside the prototype demo
  const [activeScreen, setActiveScreen] = useState<'daily_drop' | 'onboarding' | 'chat_unveil' | 'date_prep' | 'algo_settings' | 'feedback'>('daily_drop');
  
  // Current user state
  const [userProfile, setUserProfile] = useState<UserPersona>(DEMO_USER_PERSONA);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const currentMatch = DEMO_MATCH_CANDIDATES[currentMatchIndex % DEMO_MATCH_CANDIDATES.length];

  // AI Narrative State
  const [compatibilityData, setCompatibilityData] = useState<CompatibilityResult | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Chat & Photo Reveal State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'match'; text: string; flag?: any }>>([
    { sender: 'match', text: "Hey Claire, I noticed we both find restoration in quiet Sunday coffee rituals rather than packed weekend clubs." },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [chatTurnCount, setChatTurnCount] = useState(1);
  const [blurLevel, setBlurLevel] = useState<number>(3); // 3=blurred, 2=semi, 1=sharp
  const [isAnalyzingFlag, setIsAnalyzingFlag] = useState(false);

  // Date Prep State
  const [datePrepBriefing, setDatePrepBriefing] = useState<any>(null);
  const [isGeneratingPrep, setIsGeneratingPrep] = useState(false);

  // Algorithm Settings
  const [algoSettings, setAlgoSettings] = useState({
    compatibilityWeight: 85,
    lifestylePaceWeight: 90,
    serendipityFactor: 20,
    dailyLimit: 3,
    pauseNudgesEnabled: true
  });

  // Post-Date Feedback
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [postDateRating, setPostDateRating] = useState({
    energyMatched: 'yes',
    feltRespected: 'absolutely',
    chemistry: 'great_friendship'
  });

  // Fetch Live AI Compatibility Narrative
  const handleGenerateCompatibility = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/compatibility/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userA: userProfile, userB: currentMatch })
      });
      const data = await res.json();
      setCompatibilityData({
        compatibilityScore: data.compatibilityScore || 91,
        headline: data.headline || "Harmonious balance on quiet ambition with aligned conflict communication.",
        whyYouClick: data.whyYouClick || [
          "Both prioritize restorative quiet time over high-stimulation social exhaustion.",
          "Mutual attachment styles favor steady pacing without anxious love-bombing.",
          "Complementary creative disciplines that inspire meaningful deep-work conversations."
        ],
        frictionWatchouts: data.frictionWatchouts || [
          "Processing speed: One prefers to talk through feelings immediately, while the other needs 30 mins to reflect.",
          "Weekend planning: Balancing spontaneous trail walks vs structured schedules."
        ],
        conversationStarters: data.conversationStarters || [
          "Ask what sound design project he is most proud of.",
          "Share how you approach restoring historic spaces without losing their soul."
        ],
        attachmentDynamic: {
          styleA: userProfile.attachmentStyle,
          styleB: currentMatch.attachmentStyle,
          synergyScore: 94,
          dynamicAnalysis: "Secure-Secure pairing: Natural co-regulation, transparent boundary setting, and zero passive-aggressive testing.",
          advice: "Maintain open check-ins as connection deepens into month 2."
        }
      });
    } catch (e) {
      console.error(e);
      // Fallback
      setCompatibilityData({
        compatibilityScore: 93,
        headline: "High Alignment on Emotional Availability & Harmonious Lifestyle Rhythms",
        whyYouClick: [
          "Both choose slow living and restorative weekends over compulsive hyper-activity.",
          "Direct, respectful conflict styles allow disagreements to de-escalate swiftly.",
          "Shared passion for deliberate, artisanal creative disciplines."
        ],
        frictionWatchouts: [
          "Slight variance in spontaneous weekend departures vs scheduled time.",
          "Vulnerability pacing under high-stress work deadlines."
        ],
        conversationStarters: [
          "Ask about his favorite field recording location in Northern California.",
          "Discuss what Sunday morning breakfast ritual is essential."
        ],
        attachmentDynamic: {
          styleA: userProfile.attachmentStyle,
          styleB: currentMatch.attachmentStyle,
          synergyScore: 95,
          dynamicAnalysis: "Secure-Secure alignment: Direct communication without manipulative games.",
          advice: "Enjoy the steady pacing."
        }
      });
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Generate Date Prep Briefing
  const handleGenerateDatePrep = async () => {
    setIsGeneratingPrep(true);
    try {
      const res = await fetch('/api/date-prep/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matchName: currentMatch.name,
          sharedValues: [userProfile.values.lifestylePace, userProfile.values.conflictStyle],
          frictionPoints: ["Weekend scheduling"],
          meetingVibe: "Low-pressure coffee or botanical walk"
        })
      });
      const data = await res.json();
      setDatePrepBriefing(data);
    } catch (e) {
      setDatePrepBriefing({
        briefingTitle: `Pre-Date Insight for meeting ${currentMatch.name}`,
        icebreakers: [
          "You both value calm creative weekends—ask about his favorite quiet audio studio moment.",
          "Since both of you lean toward direct communication, ask what he finds most restorative after a hectic week."
        ],
        vibeSuggestions: [
          "A quiet, low-noise botanical conservatory or Japanese tea garden.",
          "An afternoon stroll through an artisanal bookstore followed by pour-over coffee."
        ],
        mindsetNudge: "Focus on curiosity rather than performance. You are exploring if their presence calms your nervous system."
      });
    } finally {
      setIsGeneratingPrep(false);
    }
  };

  // Send message in the progressive unblur chat
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;
    setInputMessage('');
    setIsAnalyzingFlag(true);

    // Call flag check endpoint
    let flagResult = null;
    try {
      const flagRes = await fetch('/api/chat/analyze-flags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageText: userText, conversationHistory: chatMessages })
      });
      flagResult = await flagRes.json();
    } catch (err) {
      flagResult = {
        flagType: 'green_flag',
        analysis: 'Healthy vulnerability and open-ended curiosity.'
      };
    } finally {
      setIsAnalyzingFlag(false);
    }

    const newMessages = [...chatMessages, { sender: 'user' as const, text: userText, flag: flagResult }];
    setChatMessages(newMessages);
    
    const newCount = chatTurnCount + 1;
    setChatTurnCount(newCount);
    
    // Progressive unblur logic
    if (newCount >= 3) {
      setBlurLevel(1); // fully clear
    } else if (newCount >= 2) {
      setBlurLevel(2); // soft vignette
    }

    // Automated thoughtful match reply
    setTimeout(() => {
      let replyText = "I completely agree. It's so rare to find someone who doesn't view free time as something to over-schedule. Have you ever visited that small ceramic studio in Hayes Valley?";
      if (newCount === 3) {
        replyText = "3 meaningful messages exchanged! Our photos are now fully clear. It feels refreshing knowing we connected on values before anything else.";
      }
      setChatMessages(prev => [...prev, { sender: 'match', text: replyText }]);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Sandbox Sub-Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 border-t-4 border-t-purple-600">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
            <h2 className="font-bold text-base text-slate-900">Aura Live MVP Prototype Simulator</h2>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Experience the core user journey: Values intake → 3 daily drops → AI compatibility → Progressive unblur
          </p>
        </div>

        {/* Prototype Screen Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#F9F5FF] p-1.5 rounded-2xl border border-purple-100">
          <button
            onClick={() => setActiveScreen('daily_drop')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'daily_drop'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Daily Curated Drop
          </button>
          <button
            onClick={() => setActiveScreen('chat_unveil')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'chat_unveil'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Progressive Unblur Chat
          </button>
          <button
            onClick={() => setActiveScreen('date_prep')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'date_prep'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. AI Date Prep
          </button>
          <button
            onClick={() => setActiveScreen('onboarding')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'onboarding'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Values Intake
          </button>
          <button
            onClick={() => setActiveScreen('algo_settings')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'algo_settings'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Algo Controls
          </button>
          <button
            onClick={() => setActiveScreen('feedback')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeScreen === 'feedback'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Post-Date Check-in
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SCREEN 1: LIMITED DAILY DROP (3/DAY) & AI COMPATIBILITY NARRATIVE */}
      {/* ========================================================================= */}
      {activeScreen === 'daily_drop' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Phone Mockup Container (Light Purple & White Theme) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-[36px] bg-white border-4 border-purple-200 shadow-2xl shadow-purple-500/10 overflow-hidden flex flex-col">
              
              {/* Phone Status Bar */}
              <div className="bg-[#F9F5FF] px-6 py-3.5 border-b border-purple-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  <span className="font-bold text-purple-800 tracking-wide text-[11px]">AURA DAILY DROP</span>
                </div>
                <span className="text-[11px] font-bold text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full">
                  Match {(currentMatchIndex % 3) + 1} of 3
                </span>
              </div>

              {/* Profile Card Body */}
              <div className="p-4 space-y-4 overflow-y-auto max-h-[580px]">
                
                {/* Photo with Soft Intentional Vignette & Compatibility Tag */}
                <div className="relative rounded-2xl overflow-hidden aspect-4/5 bg-purple-100 shadow-sm">
                  <img
                    src={currentMatch.avatar}
                    alt={currentMatch.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Compatibility Pill */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-purple-200 shadow-xs flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span className="text-xs font-bold text-purple-700">93% Core Alignment</span>
                  </div>

                  {/* Profile Header on Image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-xl font-bold">{currentMatch.name}, {currentMatch.age}</h3>
                      <span className="text-xs text-purple-200 font-medium">✓ Verified</span>
                    </div>
                    <p className="text-xs text-purple-100">{currentMatch.occupation}</p>
                    <p className="text-[11px] text-purple-200 flex items-center gap-1">
                      <Compass className="w-3 h-3" /> {currentMatch.location}
                    </p>
                  </div>
                </div>

                {/* Values-Based Alignment Chips */}
                <div className="space-y-2">
                  <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider block">
                    Mutual Value Overlaps:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F9F5FF] text-purple-800 border border-purple-100 font-semibold">
                      🕊️ {currentMatch.values.conflictStyle}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F9F5FF] text-purple-800 border border-purple-100 font-semibold">
                      🌿 {currentMatch.values.lifestylePace}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F9F5FF] text-purple-800 border border-purple-100 font-semibold">
                      🔒 {currentMatch.attachmentStyle} Attachment
                    </span>
                  </div>
                </div>

                {/* Bio Quote */}
                <div className="p-3.5 rounded-xl bg-[#F9F5FF] border border-purple-100 text-xs text-slate-700 italic leading-relaxed font-medium">
                  "{currentMatch.bioQuote}"
                </div>

                {/* Daily Drop Limit Notice */}
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2 text-[11px] text-amber-900 font-medium">
                  <Coffee className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Intentional Cap: Next curated drop refreshes at 6:00 PM tomorrow.</span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4 pt-2">
                  <button
                    onClick={() => setCurrentMatchIndex(prev => prev + 1)}
                    className="w-12 h-12 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-300 flex items-center justify-center transition-all shadow-sm"
                    title="Pass with kindness"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => {
                      setActiveScreen('chat_unveil');
                    }}
                    className="flex-1 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Connect &amp; Start Chat</span>
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: AI Compatibility Narrative & Psychological Breakdown */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Action Bar */}
            <div className="p-6 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-4 border-t-4 border-t-purple-600">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    AI Compatibility &amp; Friction Intelligence
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Real-time synthesis comparing Claire's values intake with {currentMatch.name}'s profile.
                  </p>
                </div>
                <button
                  onClick={handleGenerateCompatibility}
                  disabled={isGeneratingAi}
                  className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 transition-all flex items-center gap-2 shadow-xs shrink-0"
                >
                  <Bot className={`w-4 h-4 ${isGeneratingAi ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingAi ? 'Synthesizing...' : 'Regenerate Narrative'}</span>
                </button>
              </div>

              {/* Dynamic Narrative Box */}
              <div className="p-4 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700">
                  Core Synergy Synthesis:
                </span>
                <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                  {compatibilityData?.headline || "Both daters exhibit high alignment on restorative weekend pace, collaborative conflict communication, and mutual desire for steady emotional pacing."}
                </p>
              </div>
            </div>

            {/* Why You Click & Where Friction Emerges (2-Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Why You Click */}
              <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3 border-t-4 border-t-emerald-500">
                <div className="flex items-center gap-2 pb-2 border-b border-emerald-50">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-800">Why You Click</h4>
                </div>
                <ul className="space-y-2.5">
                  {(compatibilityData?.whyYouClick || [
                    "Both choose calm, restorative creative practices over hyper-stimulated nightlife.",
                    "Direct and gentle conflict resolution means zero passive-aggressive stonewalling.",
                    "Aligned relationship vision: prioritizing depth, emotional safety, and shared quality time."
                  ]).map((point, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span className="leading-snug font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where Friction Emerges */}
              <div className="p-5 rounded-2xl bg-white border border-amber-100 shadow-sm space-y-3 border-t-4 border-t-amber-500">
                <div className="flex items-center gap-2 pb-2 border-b border-amber-50">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <h4 className="font-bold text-xs uppercase tracking-wider text-amber-800">Potential Growth &amp; Friction</h4>
                </div>
                <ul className="space-y-2.5">
                  {(compatibilityData?.frictionWatchouts || [
                    "Processing rhythm: One processes emotions out loud while the other benefits from 30 minutes of quiet de-escalation.",
                    "Scheduling style: Balancing spontaneous weekend outings with deliberate calendar structure."
                  ]).map((point, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span className="leading-snug font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Attachment Style Dynamics Radar */}
            <div className="p-5 rounded-2xl bg-white border border-purple-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-xs uppercase tracking-wider text-purple-700 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  Attachment Theory Analysis
                </h4>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                  Secure × Secure Dynamic (95% Harmony)
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Both individuals demonstrate high emotional regulation and low rejection anxiety. In attachment theory frameworks, this pairing typically experiences low drama, high conversational transparency, and sustainable relationship pacing.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 2: CONVERSATION-FIRST PROGRESSIVE PHOTO UNVEIL CHAT */}
      {/* ========================================================================= */}
      {activeScreen === 'chat_unveil' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Progressive Unblur Interactive Chat Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md rounded-[36px] bg-white border-4 border-purple-200 shadow-2xl shadow-purple-500/10 overflow-hidden flex flex-col">
              
              {/* Chat Header with Reveal Indicator */}
              <div className="bg-[#F9F5FF] p-4 border-b border-purple-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Photo with dynamic blur filter */}
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-purple-600">
                    <img
                      src={currentMatch.avatar}
                      alt={currentMatch.name}
                      style={{
                        filter: blurLevel === 3 ? 'blur(10px)' : blurLevel === 2 ? 'blur(4px)' : 'none',
                        transition: 'filter 0.5s ease-out'
                      }}
                      className="w-full h-full object-cover"
                    />
                    {blurLevel > 1 && (
                      <div className="absolute inset-0 bg-purple-900/30 flex items-center justify-center">
                        <Lock className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{currentMatch.name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {blurLevel === 1 ? '🔓 Photos Fully Revealed' : `🔒 Progressive Reveal (${chatTurnCount}/3 messages)`}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    blurLevel === 1 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-100 text-purple-700'
                  }`}>
                    {blurLevel === 1 ? '100% Clear' : `${Math.min(chatTurnCount, 3) * 33}% Unveiled`}
                  </span>
                </div>
              </div>

              {/* Clarity Progress Bar */}
              <div className="w-full bg-purple-50 h-2 border-b border-purple-100">
                <div 
                  className="bg-purple-600 h-full transition-all duration-500"
                  style={{ width: `${Math.min(chatTurnCount, 3) * 33.3}%` }}
                />
              </div>

              {/* Chat Messages Body */}
              <div className="p-4 space-y-3.5 overflow-y-auto h-80 bg-[#F9F5FF]">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-purple-600 text-white rounded-br-xs shadow-sm font-medium'
                          : 'bg-white text-slate-900 border border-purple-100 rounded-bl-xs shadow-xs font-medium'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* AI Safety / Green Flag Tag if attached */}
                    {msg.flag && (
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>AI Insight: {msg.flag.analysis}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chat Input Form */}
              <form onSubmit={handleSendMessage} className="p-3.5 bg-white border-t border-purple-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Share a thoughtful reply..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-[#F9F5FF] border border-purple-200 text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-purple-600 font-medium"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isAnalyzingFlag}
                  className="p-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>
          </div>

          {/* Right Column: Progressive Unblur Rationale & AI Flag Advisor */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Strategic Mechanism Card */}
            <div className="p-6 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-3 border-t-4 border-t-purple-600">
              <div className="flex items-center gap-2">
                <Sparkle className="w-4 h-4 text-purple-600" />
                <h3 className="font-bold text-sm text-slate-900">How Conversation-First Photo Unveil Works</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Rather than forcing total blindness, Aura uses an intentional 3-stage progressive reveal. This prevents superficial instant rejection while maintaining biological attraction validation once foundational psychological rapport is established.
              </p>

              {/* 3 Steps */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs">
                <div className={`p-3 rounded-2xl border ${chatTurnCount < 2 ? 'bg-[#F9F5FF] border-purple-600 text-purple-700 font-bold' : 'bg-white border-slate-200 text-slate-500'}`}>
                  <span className="block text-[10px] uppercase font-black">Step 1</span>
                  <span>Soft Blur</span>
                </div>
                <div className={`p-3 rounded-2xl border ${chatTurnCount === 2 ? 'bg-[#F9F5FF] border-purple-600 text-purple-700 font-bold' : 'bg-white border-slate-200 text-slate-500'}`}>
                  <span className="block text-[10px] uppercase font-black">Step 2</span>
                  <span>Vignette (2 msgs)</span>
                </div>
                <div className={`p-3 rounded-2xl border ${chatTurnCount >= 3 ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold' : 'bg-white border-slate-200 text-slate-500'}`}>
                  <span className="block text-[10px] uppercase font-black">Step 3</span>
                  <span>Full Clarity</span>
                </div>
              </div>
            </div>

            {/* AI Communication Coach / Flag Advisor */}
            <div className="p-6 rounded-3xl bg-white border border-purple-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-xs uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  AI Communication Guard (Opt-in)
                </h4>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Private &amp; Ephemeral
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Aura scans for healthy communication green flags (clear boundaries, active listening) and gently alerts you if high-pressure love-bombing or passive-aggression is detected.
              </p>
              
              <div className="p-3.5 rounded-2xl bg-[#F9F5FF] border border-purple-200 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-purple-700 block">Example Green-Flag Nudge:</span>
                <p className="italic font-medium">"High reciprocal curiosity: Your match asked about your creative studio work without pivoting the topic back to themselves."</p>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 3: AI DATE PREP BRIEFINGS */}
      {/* ========================================================================= */}
      {activeScreen === 'date_prep' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-6 border-t-4 border-t-purple-600">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-100">
            <div>
              <div className="flex items-center gap-2">
                <Coffee className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-lg text-slate-900">AI "Date Prep" Briefing for {currentMatch.name}</h3>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Psychologically grounded conversation starters &amp; personalized date recommendations before your first in-person meeting.
              </p>
            </div>
            <button
              onClick={handleGenerateDatePrep}
              disabled={isGeneratingPrep}
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-2 shrink-0"
            >
              <Sparkles className={`w-4 h-4 ${isGeneratingPrep ? 'animate-spin' : ''}`} />
              <span>{isGeneratingPrep ? 'Generating Briefing...' : 'Generate New Briefing'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Card 1: Icebreakers */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                💬 Shared-Value Icebreakers
              </span>
              <ul className="space-y-2.5 text-xs text-slate-700">
                {(datePrepBriefing?.icebreakers || [
                  "Ask what inspired his latest documentary sound design project.",
                  "Share how you decompress after intense restoration work.",
                  "Compare favorite quiet neighborhood bakeries."
                ]).map((starter: string, idx: number) => (
                  <li key={idx} className="p-3 rounded-xl bg-white border border-purple-100 leading-relaxed font-medium shadow-2xs">
                    "{starter}"
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: Low-Pressure Date Spots */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                ☕ Low-Pressure Vibe Venues
              </span>
              <ul className="space-y-2.5 text-xs text-slate-700">
                {(datePrepBriefing?.vibeSuggestions || [
                  "A botanical conservatory walk (low acoustic noise, continuous gentle movement).",
                  "Independent indie bookstore browsing followed by artisanal tea.",
                  "Quiet ceramic studio open-house or museum courtyard."
                ]).map((venue: string, idx: number) => (
                  <li key={idx} className="p-3 rounded-xl bg-white border border-purple-100 leading-relaxed flex items-center gap-2 font-medium shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-purple-600 shrink-0" />
                    <span>{venue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Nervous System Mindset Nudge */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                🧘 Mindful Dating Nudge
              </span>
              <div className="p-3.5 rounded-xl bg-white border border-purple-100 text-xs text-slate-700 italic leading-relaxed font-medium shadow-2xs">
                "{datePrepBriefing?.mindsetNudge || "Approach this meeting with curious exploration rather than interview performance. Notice how your body feels in their presence."}"
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                Anti-Burnout Rule: Keep first dates under 75 minutes to preserve curiosity.
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 4: VALUES-BASED INTAKE QUESTIONNAIRE */}
      {/* ========================================================================= */}
      {activeScreen === 'onboarding' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-6 max-w-2xl mx-auto border-t-4 border-t-purple-600">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-600">P0 MVP Feature Teardown</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">Values-Based Conversational Intake</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Instead of swiping on selfies, Aura captures 4 foundational psychological pillars during sign-up.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            
            {/* Question 1: Conflict Style */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <label className="font-bold text-slate-900 block">1. When a disagreement occurs, your natural instinct is to:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  'Direct & Gentle: Talk it through calmly right away',
                  'Needs Cool-down: Take 30 mins to reflect, then discuss',
                  'Collaborative: Brainstorm solutions side-by-side',
                  'Avoidant: Prefer to move past it without dwelling'
                ].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setUserProfile(prev => ({
                      ...prev,
                      values: { ...prev.values, conflictStyle: opt.split(':')[0] as any }
                    }))}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      userProfile.values.conflictStyle === opt.split(':')[0]
                        ? 'bg-purple-600 text-white font-bold border-purple-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 font-medium'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Lifestyle Pace */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <label className="font-bold text-slate-900 block">2. Your ideal pace of life on weekends is:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  'Slow living & Deep focus',
                  'High-growth & Spontaneous',
                  'Balanced Rhythm',
                  'Work-centric Builder'
                ].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setUserProfile(prev => ({
                      ...prev,
                      values: { ...prev.values, lifestylePace: opt as any }
                    }))}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      userProfile.values.lifestylePace === opt
                        ? 'bg-purple-600 text-white font-bold border-purple-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 font-medium'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3: Attachment Style */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-3">
              <label className="font-bold text-slate-900 block">3. In romantic connections, you value:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  'Secure: Consistent communication without games',
                  'Anxious-Leaning: Frequent reassurance and warmth',
                  'Avoidant-Leaning: Preserving personal independence',
                  'Securely Exploring: Open to growth and steady pacing'
                ].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setUserProfile(prev => ({
                      ...prev,
                      attachmentStyle: opt.split(':')[0] as any
                    }))}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      userProfile.attachmentStyle === opt.split(':')[0]
                        ? 'bg-purple-600 text-white font-bold border-purple-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300 font-medium'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-200 text-xs flex items-center gap-2.5 font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Profile Values Saved. Your matching algorithm has updated its compatibility vector.</span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 5: ALGORITHM SETTINGS & ANTI-BURNOUT CONTROLS */}
      {/* ========================================================================= */}
      {activeScreen === 'algo_settings' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-6 max-w-2xl mx-auto border-t-4 border-t-purple-600">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-600">Anti-Burnout Pillar</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">Transparent Matchmaking Algorithm Levers</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Give users explicit control over their matching engine rather than black-box engagement maximization.
            </p>
          </div>

          <div className="space-y-5 text-xs">
            
            {/* Slider 1: Long-term vs Serendipity */}
            <div className="space-y-2.5 p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Long-Term Compatibility Anchor vs Spontaneous Discovery</span>
                <span className="text-purple-700 font-extrabold">{algoSettings.compatibilityWeight}% Values Focused</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={algoSettings.compatibilityWeight}
                onChange={(e) => setAlgoSettings(prev => ({ ...prev, compatibilityWeight: Number(e.target.value) }))}
                className="w-full accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                <span>More Serendipitous</span>
                <span>Strict Psychological Anchor</span>
              </div>
            </div>

            {/* Slider 2: Daily Suggestion Cap */}
            <div className="space-y-2.5 p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>Daily Curated Matches (Prevents Swipe Fatigue)</span>
                <span className="text-purple-700 font-extrabold">{algoSettings.dailyLimit} matches / day</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={algoSettings.dailyLimit}
                onChange={(e) => setAlgoSettings(prev => ({ ...prev, dailyLimit: Number(e.target.value) }))}
                className="w-full accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                <span>1 Intentional Drop (Deep focus)</span>
                <span>5 Matches (Max daily limit)</span>
              </div>
            </div>

            {/* Toggle: Pause and Reflect Nudges */}
            <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 block">Mindful Usage Pause Nudges</span>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Prompt a 5-minute reflection if browsing compulsively past 10 PM.</p>
              </div>
              <button
                onClick={() => setAlgoSettings(prev => ({ ...prev, pauseNudgesEnabled: !prev.pauseNudgesEnabled }))}
                className={`w-12 h-6 rounded-full transition-colors p-1 ${
                  algoSettings.pauseNudgesEnabled ? 'bg-purple-600' : 'bg-slate-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  algoSettings.pauseNudgesEnabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 6: POST-DATE FEEDBACK CHECK-IN */}
      {/* ========================================================================= */}
      {activeScreen === 'feedback' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-xl shadow-purple-500/5 space-y-6 max-w-xl mx-auto border-t-4 border-t-purple-600">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-purple-600">Post-Match Loop</span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">Structured Post-Date Check-In (15 Secs)</h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Retrains the recommendation algorithm based on offline chemistry without vindictive rating scales.
            </p>
          </div>

          {!feedbackSubmitted ? (
            <div className="space-y-4 text-xs">
              <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-2.5">
                <label className="font-bold text-slate-900 block">Did their real-life energy match their profile narrative?</label>
                <div className="flex gap-2.5">
                  {['yes', 'somewhat', 'not_quite'].map((val) => (
                    <button
                      key={val}
                      onClick={() => setPostDateRating(prev => ({ ...prev, energyMatched: val }))}
                      className={`flex-1 py-2.5 rounded-xl border font-bold text-xs transition-all ${
                        postDateRating.energyMatched === val
                          ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {val === 'yes' ? '✨ Yes, authentic' : val === 'somewhat' ? 'Neutral' : 'Different'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#F9F5FF] border border-purple-100 space-y-2.5">
                <label className="font-bold text-slate-900 block">Did you feel respected and emotionally safe?</label>
                <div className="flex gap-2.5">
                  {['absolutely', 'mostly', 'felt_pressured'].map((val) => (
                    <button
                      key={val}
                      onClick={() => setPostDateRating(prev => ({ ...prev, feltRespected: val }))}
                      className={`flex-1 py-2.5 rounded-xl border font-bold text-xs transition-all ${
                        postDateRating.feltRespected === val
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {val === 'absolutely' ? '🛡️ 100% Safe' : val === 'mostly' ? 'Yes' : 'Flag issue'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setFeedbackSubmitted(true)}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-md shadow-purple-600/20 transition-all"
              >
                Submit Private Feedback
              </button>
            </div>
          ) : (
            <div className="p-6 text-center space-y-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-sm text-emerald-900">Thank You for Keeping Aura High-Trust</h4>
              <p className="text-xs text-emerald-700 font-medium">
                Your response is 100% confidential and helps calibrate your future daily drops.
              </p>
              <button
                onClick={() => setFeedbackSubmitted(false)}
                className="text-xs text-purple-700 font-bold underline hover:text-purple-900 mt-2 block mx-auto"
              >
                Reset Feedback Demo
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
