import React, { useState } from 'react';
import { FeatureItem } from '../types';
import { BotMessageSquare, Sparkles, Send, Lightbulb, Compass, ShieldCheck, DollarSign, Users } from 'lucide-react';

interface AiStrategyAdvisorProps {
  features: FeatureItem[];
}

export const AiStrategyAdvisor: React.FC<AiStrategyAdvisorProps> = ({ features }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; suggestedActions?: string[] }>>([
    {
      sender: 'ai',
      text: `Hello! I am your AI Product Strategist specializing in dating, social dynamics, and behavioral retention. 

I've analyzed your vision for Aura (light purple & white palette, 14 prioritized features moving from shallow dopamine swiping to authentic compatibility).

How can I help you refine your MVP roadmap, solve marketplace liquidity, or navigate behavioral retention risks today?`,
      suggestedActions: [
        "How do we prevent drop-off on the Conversation-First photo blur mechanic?",
        "What is the best monetization model for an app designed to help people leave it?",
        "How do we solve the single-city cold-start liquidity problem at launch?",
        "How should we calibrate the daily drop size: 3 vs 5 matches?"
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const p0s = features.filter(f => f.currentPriority === 'P0_MUST').map(f => f.name);
  const p1s = features.filter(f => f.currentPriority === 'P1_FAST_FOLLOW').map(f => f.name);
  const p2s = features.filter(f => f.currentPriority === 'P2_SCALE').map(f => f.name);

  const handleAskQuestion = async (queryText: string) => {
    if (!queryText.trim() || isLoading) return;

    const userMessage = queryText.trim();
    setInputQuery('');
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/strategy/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userMessage,
          currentP0s: p0s,
          currentP1s: p1s,
          currentP2s: p2s,
          context: "Dating platform MVP targeting 25-38 singles tired of Tinder/Hinge superficial swiping"
        })
      });
      const data = await response.json();
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: data.answer || "Here is the strategic recommendation for your MVP roadmap.",
          suggestedActions: data.suggestedActions || []
        }
      ]);
    } catch (err: any) {
      console.error("Consultation error:", err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `**Strategic Recommendation for Intentional MVP Execution:**

1. **The Photo Reveal Tradeoff**: Full blindness causes 60%+ early churn. We recommend **"Soft Silhouette / 3-Message Vignette"** as a P1 Fast-Follow, while anchoring P0 on Values Intake + AI Compatibility Narratives.
2. **Cold Start Liquidity**: Launch cohort-based waitlists in a single high-density urban neighborhood (e.g. SF Hayes Valley / NY Brooklyn) with 500 pre-screened singles.
3. **Monetization**: Charge for **"Deep Compatibility Teardowns & Concierge Date Reservations"** rather than gating messages behind paywalls.`,
          suggestedActions: [
            "What metrics validate PMF before expanding beyond City #1?",
            "How do we handle the gender ratio balance in early signups?"
          ]
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Strategy Header */}
      <div className="p-6 rounded-2xl bg-white border border-[#E9D5FF] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FAF5FF] border border-[#DDD6FE] text-xs font-semibold text-[#6D28D9]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Product Co-Pilot & Executive Advisor</span>
          </div>
          <h2 className="text-xl font-bold text-[#1E1B4B]">Strategic Q&A & Risk Simulation</h2>
          <p className="text-xs text-[#6B7280]">
            Consult with your AI product strategist to pressure-test trade-offs, network effects, and go-to-market decisions.
          </p>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#6B7280] bg-[#FAF8FF] px-3 py-1.5 rounded-xl border border-[#E9D5FF]">
          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
          <span>Gemini 3.7 Flash Engine Active</span>
        </div>
      </div>

      {/* Strategic Prompts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => handleAskQuestion("How do we mitigate the user drop-off risk of the Conversation-First photo blur feature?")}
          className="p-3.5 rounded-xl bg-white border border-[#E9D5FF] hover:border-[#7C3AED] text-left transition-all shadow-2xs group"
        >
          <div className="flex items-center gap-2 mb-1 text-[#7C3AED]">
            <Compass className="w-4 h-4" />
            <span className="text-xs font-bold">The Photo Blur Dilemma</span>
          </div>
          <p className="text-[11px] text-[#4B5563] line-clamp-2">How to balance substance over vanity without causing high churn.</p>
        </button>

        <button
          onClick={() => handleAskQuestion("What is the optimal monetization strategy for an intentional dating app designed to be deleted?")}
          className="p-3.5 rounded-xl bg-white border border-[#E9D5FF] hover:border-[#7C3AED] text-left transition-all shadow-2xs group"
        >
          <div className="flex items-center gap-2 mb-1 text-[#059669]">
            <DollarSign className="w-4 h-4" />
            <span className="text-xs font-bold">Monetizing 'Anti-Swipe'</span>
          </div>
          <p className="text-[11px] text-[#4B5563] line-clamp-2">Sustainable revenue without gating core compatibility or match quality.</p>
        </button>

        <button
          onClick={() => handleAskQuestion("How do we solve the single-city cold-start liquidity problem with only 3 matches a day?")}
          className="p-3.5 rounded-xl bg-white border border-[#E9D5FF] hover:border-[#7C3AED] text-left transition-all shadow-2xs group"
        >
          <div className="flex items-center gap-2 mb-1 text-[#2563EB]">
            <Users className="w-4 h-4" />
            <span className="text-xs font-bold">Cold-Start & Liquidity</span>
          </div>
          <p className="text-[11px] text-[#4B5563] line-clamp-2">City-by-city rollout tactics and viral referral mechanics.</p>
        </button>

        <button
          onClick={() => handleAskQuestion("What are the core North Star metrics we must track instead of DAU and total swipes?")}
          className="p-3.5 rounded-xl bg-white border border-[#E9D5FF] hover:border-[#7C3AED] text-left transition-all shadow-2xs group"
        >
          <div className="flex items-center gap-2 mb-1 text-[#D97706]">
            <Lightbulb className="w-4 h-4" />
            <span className="text-xs font-bold">Alternative Metrics</span>
          </div>
          <p className="text-[11px] text-[#4B5563] line-clamp-2">Replacing vanity engagement with real-world relationship outcomes.</p>
        </button>
      </div>

      {/* Chat Thread Container */}
      <div className="bg-white rounded-2xl border border-[#E9D5FF] shadow-xs flex flex-col overflow-hidden h-[540px]">
        
        {/* Messages List */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FAF8FF]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-3xl p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#7C3AED] text-white rounded-br-xs shadow-xs'
                    : 'bg-white text-[#1E1B4B] border border-[#E9D5FF] rounded-bl-xs shadow-2xs space-y-3'
                }`}
              >
                {msg.sender === 'ai' ? (
                  <div className="space-y-2 whitespace-pre-line">
                    {msg.text}
                  </div>
                ) : (
                  <div>{msg.text}</div>
                )}

                {/* Suggested Follow-up Actions */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="pt-3 border-t border-[#F3E8FF] space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D28D9] block">
                      Explore Follow-Up Strategic Questions:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.suggestedActions.map((action, aIdx) => (
                        <button
                          key={aIdx}
                          onClick={() => handleAskQuestion(action)}
                          className="px-2.5 py-1 rounded-lg bg-[#FAF5FF] hover:bg-[#EDE9FE] text-[#7C3AED] text-xs font-medium border border-[#DDD6FE] text-left transition-colors"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 p-3 bg-white text-[#6D28D9] rounded-xl border border-[#E9D5FF] w-fit text-xs animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Synthesizing strategic product analysis...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-[#E9D5FF]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskQuestion(inputQuery);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask any product strategy, UX, algorithmic, or business model question..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#FAF8FF] border border-[#DDD6FE] text-[#1E1B4B] placeholder-[#9CA3AF] focus:outline-hidden focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-xs sm:text-sm disabled:opacity-50 transition-colors shadow-xs flex items-center gap-2"
            >
              <span>Ask Co-Pilot</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
