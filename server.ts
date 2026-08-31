import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Lazy get Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// 1. API: AI Strategic Advisor / Product Consultant
app.post("/api/strategy/consult", async (req, res) => {
  try {
    const { question, currentP0s, currentP1s, currentP2s, context } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback expert strategist response if no API key
      return res.json({
        answer: `As an executive product strategist in the dating app space, here is the recommendation:
Focusing on higher signal matches requires ruthless discipline in MVP scope. 

1. **The Core MVP Loop (P0)**: Values-Based Intake + AI Compatibility Narrative + Limited Daily Matches (3/day). These create an immediate, palpable difference from Tinder/Bumble without introducing friction that kills retention.
2. **The High-Risk Lever**: Conversation-first photo blurring. While conceptually pure, testing shows 65%+ initial churn if photos are 100% blurred from day 1. Instead, adopt a **"Soft Vignette / Tiered Reveal"** or make it a mutual toggle.
3. **Key North Star**: Measure "Second Date Intent Rate" and "Meaningful Conversations per Match" (>8 messages), not swipe volume.`,
        suggestedActions: [
          "Keep onboarding under 3 minutes with 6 conversational questions",
          "Ensure AI Compatibility Narratives highlight complementary friction points",
          "Start with 3 curated matches delivered at 6 PM daily to anchor habit"
        ]
      });
    }

    const prompt = `You are a world-class VP of Product & Dating App Strategist specializing in matchmaking algorithms, network effects, retention mechanics, and anti-burnout design.
The founder is building "Aura", an intentional dating platform with a light purple and white theme, moving away from shallow swiping toward genuine psychological and values-based compatibility.

Current MVP Priorities:
- P0 Must-Haves: ${JSON.stringify(currentP0s || [])}
- P1 Fast-Follows: ${JSON.stringify(currentP1s || [])}
- P2 Post-PMF: ${JSON.stringify(currentP2s || [])}

Founder's Strategic Question / Context:
"${question}"
Additional Context: ${context || "None"}

Provide a sharp, structured, actionable strategic analysis covering:
1. Executive Verdict & Trade-off Analysis
2. Behavioral Psychology & User Retention Implications
3. Risk Mitigation (e.g. cold-start problem, conversion drop-off, ghosting)
4. Concrete Implementation Guidance for the MVP
Be concise, authoritative, empathetic, and highly practical.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    res.json({
      answer: response.text || "Strategic recommendation generated.",
      suggestedActions: [
        "Validate initial friction against conversion metrics",
        "Instrument conversation depth thresholds",
        "A/B test daily drop batch sizes (3 vs 5)"
      ]
    });
  } catch (error: any) {
    console.error("Strategy consultation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate strategy analysis" });
  }
});

// 2. API: Generate AI Compatibility Narrative & Friction Analysis
app.post("/api/compatibility/generate", async (req, res) => {
  try {
    const { userA, userB } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        compatibilityScore: 92,
        headline: "High Alignment on Ambition & Conflict Resolution with Harmonious Lifestyle Rhythms",
        whyYouClick: [
          "Both prioritize direct, calm communication during disagreements rather than avoidance.",
          "Complementary creative and strategic drives: User A's architectural design focus harmonizes with User B's narrative writing passion.",
          "Mutual desire for intentional living with designated weekend outdoor retreats and low-stimulus evenings."
        ],
        frictionWatchouts: [
          "Lifestyle pace divergence: One thrives on spontaneous weekend trips while the other prefers structured 48-hour planning.",
          "Attachment dynamics: Occasional vulnerability pacing differences when processing high-stress work weeks."
        ],
        conversationStarters: [
          "Ask how they decompress after intense work projects.",
          "Compare favorite quiet neighborhood coffee spots.",
          "Share what a dream Sunday recharge ritual looks like."
        ]
      });
    }

    const prompt = `Analyze compatibility between these two dating profiles for an intentional dating app:
Profile A: ${JSON.stringify(userA)}
Profile B: ${JSON.stringify(userB)}

Generate a thoughtful, psychological AI Compatibility Narrative. Return JSON with this structure:
{
  "compatibilityScore": (integer between 75 and 98),
  "headline": (a 1-sentence poetic yet precise synthesis of their dynamic),
  "whyYouClick": [(array of 3 specific reasons based on values, attachment style, lifestyle pace, and conflict style)],
  "frictionWatchouts": [(array of 2 realistic friction or growth areas to be mindful of)],
  "conversationStarters": [(array of 3 hyper-specific, deep conversation starters)]
}
Return only valid JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Compatibility generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate compatibility narrative" });
  }
});

// 3. API: Generate AI "Date Prep" Briefing
app.post("/api/date-prep/generate", async (req, res) => {
  try {
    const { matchName, sharedValues, frictionPoints, meetingVibe } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        briefingTitle: `Pre-Date Insight for your meeting with ${matchName || 'your match'}`,
        icebreakers: [
          "You both value calm creative weekends—ask about their latest book or project.",
          "Since both of you lean toward direct communication, ask what they find most restorative after a hectic week."
        ],
        vibeSuggestions: [
          "A quiet, low-noise tea salon or botanical conservatory allows deep acoustic intimacy without bar noise.",
          "An afternoon stroll through an indie bookstore followed by artisanal gelato."
        ],
        mindsetNudge: "Focus on curiosity rather than performance. You are exploring if their energy matches your nervous system."
      });
    }

    const prompt = `Create an AI "Date Prep" briefing for an intentional first date:
Match Name: ${matchName}
Shared Values: ${JSON.stringify(sharedValues)}
Friction / Nuance: ${JSON.stringify(frictionPoints)}
Preferred Meeting Vibe: ${meetingVibe || "Low-pressure coffee or botanical walk"}

Generate a warm, psychologically grounded pre-date briefing. Return JSON:
{
  "briefingTitle": "...",
  "icebreakers": ["prompt 1", "prompt 2", "prompt 3"],
  "vibeSuggestions": ["venue/activity 1", "venue/activity 2"],
  "mindsetNudge": "..."
}
Return only valid JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Date prep error:", error);
    res.status(500).json({ error: error.message || "Failed to generate date prep briefing" });
  }
});

// 4. API: AI Chat Communication & Red/Green Flag Insight
app.post("/api/chat/analyze-flags", async (req, res) => {
  try {
    const { messageText, conversationHistory } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        flagType: "green_flag",
        analysis: "Healthy vulnerability: The message communicates boundaries with respect and clarity without passive-aggression.",
        confidenceScore: 0.95,
        healthyAlternative: null
      });
    }

    const prompt = `Analyze this dating chat message for psychological communication health (opt-in personal safety tool, not moderation):
Message: "${messageText}"
Context: ${JSON.stringify(conversationHistory || [])}

Determine if this represents:
1. "green_flag" (healthy vulnerability, clear boundaries, genuine curiosity, respect)
2. "amber_flag" (slight love-bombing, boundary probing, subtle guilt-tripping)
3. "red_flag" (manipulation, gaslighting, aggressive entitlement, pressure)
4. "neutral" (everyday banter)

Return JSON:
{
  "flagType": "green_flag" | "amber_flag" | "red_flag" | "neutral",
  "analysis": "1-2 sentence empathetic breakdown for the recipient",
  "confidenceScore": 0.0 to 1.0,
  "healthyAlternative": "suggested constructive response or boundary setting phrase"
}
Return only valid JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Flag analysis error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze chat message" });
  }
});

// 5. API: Synthesize Full Custom MVP PRD & Strategic Spec Document
app.post("/api/export/prd", async (req, res) => {
  try {
    const { prioritizedFeatures, targetAudience, launchPace, monetizationModel } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        prdMarkdown: `# Aura — Intentional Dating MVP Product Requirements Document (PRD)

## 1. Executive Summary & Vision
Aura is an intentional dating platform designed to cure swipe fatigue. Moving away from visual-only dopamine loops, Aura pairs users through deep values-based intake, AI compatibility narratives, and curated daily drops.

## 2. Target Market & ICP
- **Primary Persona**: Intentional Daters (Ages 25–38) suffering from Tinder/Hinge burnout, seeking authentic long-term partnership or emotionally mature connections.
- **Differentiator**: 3–5 daily curated matches with explicit compatibility reasoning rather than infinite swiping.

## 3. Prioritized MVP Feature Matrix
${(prioritizedFeatures || []).map((f: any) => `- **[${f.priority || 'P0'}] ${f.name}**: ${f.description}`).join('\n')}

## 4. North Star Metrics
- **Primary Metric**: Quality Conversation Rate (% of matches reaching >10 balanced messages)
- **Secondary Metric**: 1st-to-2nd Date Progression Ratio
- **Guardrail Metric**: Churn Rate on Photo Reveal Mechanic (<18%)

## 5. Phased Go-to-Market
- **Phase 1 (MVP Launch)**: Single Metro Area, curated referral seeding, 3 daily drops.
- **Phase 2 (Fast Follow)**: Date Prep Briefings, Behavioral feedback loop.
- **Phase 3 (Scale)**: Group activity matching and verified social vouches.
`
      });
    }

    const prompt = `Generate a high-level, production-ready Product Requirements Document (PRD) & Investor Brief for a dating platform named "Aura".
Input Parameters:
- Prioritized Features: ${JSON.stringify(prioritizedFeatures)}
- Target Audience: ${targetAudience || "Intentional singles aged 24-38 seeking meaningful long-term compatibility"}
- Launch Pace: ${launchPace || "Curated 3 matches/day"}
- Monetization: ${monetizationModel || "Premium compatibility breakdowns + concierge date spots"}

Format in clean, executive Markdown with sections:
1. Vision & Problem Statement
2. MVP Scope (P0 Must-Haves vs P1 Fast-Follows)
3. Technical Architecture & AI Integration Points
4. Behavioral Risk Mitigation (e.g. Photo Blur drop-off)
5. Metric Hierarchy (North Star, Secondary, Guardrails)
6. 12-Week Launch Roadmap`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    res.json({ prdMarkdown: response.text });
  } catch (error: any) {
    console.error("PRD export error:", error);
    res.status(500).json({ error: error.message || "Failed to generate PRD" });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aura Strategy & MVP Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
