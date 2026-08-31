import { FeatureItem, UserPersona } from '../types';

export const INITIAL_FEATURES: FeatureItem[] = [
  // CATEGORY 1: Understanding compatibility beyond photos
  {
    id: 'feat_values_onboarding',
    name: 'Values-Based Onboarding Intake',
    category: 'compatibility',
    categoryLabel: 'Understanding Compatibility',
    summary: 'Structured, conversational intake capturing conflict style, ambition/lifestyle pace, family plans, and emotional availability.',
    problemSolved: 'Swiping apps optimize for immediate aesthetic impulse while ignoring foundational dealbreakers that cause 80%+ of early breakups.',
    strategicRationale: 'Anchors the user mindset from superficial shopping to intentional partnership. Serves as the ground-truth dataset for the matching engine.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'MEDIUM',
    impact: 'TRANSFORMATIVE',
    riceScore: {
      reach: 10,
      impact: 5,
      confidence: 0.95,
      effort: 2.5,
      calculatedScore: 19.0, // (10 * 5 * 0.95) / 2.5
    },
    risksAndPitfalls: [
      'Onboarding drop-off if questionnaire feels like a clinical test.',
      'Aspirational answering (users selecting who they wish they were vs who they are).'
    ],
    countermeasures: [
      'Use conversational, scenario-based prompts ("On a Sunday with zero plans..." instead of "Rate your ambition 1-5").',
      'Progressive intake: 5 core questions during sign-up, unlock deeper nuances post-onboarding.'
    ],
    metricsToTrack: [
      'Onboarding Completion Rate (Target: >78%)',
      'Correlation between answered values and 2nd date satisfaction.'
    ],
    technicalComplexity: 'Frontend conversational step-form + Postgres/JSON profile schema.',
    whyTinderCantCopyEasily: 'Tinder’s business model depends on instant low-friction onboarding to fuel instant swipe dopamine.'
  },
  {
    id: 'feat_ai_compatibility_narrative',
    name: 'AI Compatibility & Friction Narratives',
    category: 'compatibility',
    categoryLabel: 'Understanding Compatibility',
    summary: 'Brief, contextual AI explanation of why two people might click and where potential communication friction could emerge.',
    problemSolved: 'Users stare at disjointed photos and generic bullet points, struggling to imagine how everyday life or arguments would actually feel.',
    strategicRationale: 'Creates the "aha moment" of high emotional resonance. Transparently discussing friction builds immense user trust.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'TRANSFORMATIVE',
    riceScore: {
      reach: 10,
      impact: 4.8,
      confidence: 0.9,
      effort: 1.8,
      calculatedScore: 24.0,
    },
    risksAndPitfalls: [
      'Hallucinated or overly generic astrology-like horoscopes.',
      'Negative friction phrasing discouraging matches prematurely.'
    ],
    countermeasures: [
      'Grounded structured prompting using verified psychological frameworks (e.g. Gottman conflict styles).',
      'Framing friction as "Growth & Synergy Nuances" rather than absolute dealbreakers.'
    ],
    metricsToTrack: [
      'Narrative Read Duration (>12s avg)',
      'Match-to-Chat Conversion Rate (+45% benchmark).'
    ],
    technicalComplexity: 'LLM orchestration (Gemini Flash) with prompt caching and structured JSON schema.',
    whyTinderCantCopyEasily: 'Requires deep underlying behavioral intake; shallow profile data yields generic AI fluff.'
  },
  {
    id: 'feat_attachment_matching',
    name: 'Attachment-Style Aware Dynamics',
    category: 'compatibility',
    categoryLabel: 'Understanding Compatibility',
    summary: 'Validated attachment framework (Secure, Anxious, Avoidant dynamics) to flag synergistic vs triggering pairings.',
    problemSolved: 'The classic "Anxious-Avoidant Trap" is rampant on swiping apps, leading to ghosting, emotional distress, and dating burnout.',
    strategicRationale: 'Massive organic viral appeal among Millennials and Gen-Z who actively study attachment theory; provides clinical grounding.',
    mvpRecommendation: 'P1_FAST_FOLLOW',
    currentPriority: 'P1_FAST_FOLLOW',
    effort: 'MEDIUM',
    impact: 'VERY_HIGH',
    riceScore: {
      reach: 8,
      impact: 4.2,
      confidence: 0.85,
      effort: 2.8,
      calculatedScore: 10.2,
    },
    risksAndPitfalls: [
      'Armchair psychology pathologizing users (e.g. stigmatizing avoidant daters).',
      'Reductionist categorization of complex fluid human behavior.'
    ],
    countermeasures: [
      'Focus on "Communication Dynamics & Needs" rather than diagnostic labels.',
      'Provide mutual co-regulation tips for mixed attachment pairs.'
    ],
    metricsToTrack: [
      'Chat Longevity for cross-attachment pairs',
      'User NPS on relationship insight accuracy.'
    ],
    technicalComplexity: 'Psychological scoring rubric + dynamic compatibility weighting matrix.',
    whyTinderCantCopyEasily: 'Requires psychological credibility and educational UI that contradicts fast-paced hookup culture.'
  },
  {
    id: 'feat_adaptive_behavior',
    name: 'Adaptive Behavioral Feedback Learning',
    category: 'compatibility',
    categoryLabel: 'Understanding Compatibility',
    summary: 'Machine learning model that updates preferences based on genuine conversational flow, response depth, and date outcomes, not just swipe clicks.',
    problemSolved: 'Revealed preference on swipe apps reinforces physical biases while ignoring conversational rapport.',
    strategicRationale: 'Drives long-term retention and defensible proprietary data moats as the dataset compounds.',
    mvpRecommendation: 'P2_SCALE',
    currentPriority: 'P2_SCALE',
    effort: 'HIGH',
    impact: 'HIGH',
    riceScore: {
      reach: 7,
      impact: 4.0,
      confidence: 0.7,
      effort: 4.5,
      calculatedScore: 4.35,
    },
    risksAndPitfalls: [
      'Cold-start data sparsity in MVP stage.',
      'High engineering overhead before product-market fit is proven.'
    ],
    countermeasures: [
      'Use rule-based heuristics and explicit post-date feedback for MVP; transition to ML embeddings at 10k+ MAU.'
    ],
    metricsToTrack: [
      'Match acceptance rate improvement over user lifecycle (Week 1 vs Week 4).'
    ],
    technicalComplexity: 'Vector embeddings, engagement event streaming, ML retraining pipeline.',
    whyTinderCantCopyEasily: 'Tinder optimizes for ad/subscription engagement duration, not conversational depth.'
  },

  // CATEGORY 2: Reducing the shallow-swipe problem
  {
    id: 'feat_limited_daily_matches',
    name: 'Limited Daily Curated Drops (3–5/day)',
    category: 'anti_swipe',
    categoryLabel: 'Reducing Shallow Swipes',
    summary: 'Hard cap of 3–5 hand-curated suggestions delivered daily at a set time (e.g. 6 PM) with explicit compatibility reasoning.',
    problemSolved: 'The "Paradox of Choice" and endless slot-machine swiping causes decision fatigue, objectification, and 90%+ ghosting.',
    strategicRationale: 'Creates an intentional daily ritual, restores perceived value to every single profile, and kills mindless compulsive usage.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'TRANSFORMATIVE',
    riceScore: {
      reach: 10,
      impact: 5.0,
      confidence: 0.95,
      effort: 1.5,
      calculatedScore: 31.6,
    },
    risksAndPitfalls: [
      'Users feeling "starved" of content if the 3 matches aren’t compelling.',
      'Immediate churn if geo-density is low during regional rollout.'
    ],
    countermeasures: [
      'Ensure high-quality match narratives and a "Reflect or Explore Values" hub if daily queue is exhausted.',
      'City-by-city localized waitlist launches to guarantee liquidity.'
    ],
    metricsToTrack: [
      'Daily Drop Open Rate (>65%)',
      'Profile Review Time per Card (Target: >30 seconds vs Tinder’s 1.2s).'
    ],
    technicalComplexity: 'Scheduled cron worker + matchmaking ranking queue.',
    whyTinderCantCopyEasily: 'Directly undermines Tinder’s infinite-scroll monetization model (Gold/Boosts).'
  },
  {
    id: 'feat_convo_first_matching',
    name: 'Conversation-First Progressive Photo Unveil',
    category: 'anti_swipe',
    categoryLabel: 'Reducing Shallow Swipes',
    summary: 'Photos begin with an elegant soft blur or vignette, progressively unveiling clarity as 3 meaningful message exchanges occur.',
    problemSolved: 'Instant visual prejudice discards potentially harmonious partners in under 500 milliseconds.',
    strategicRationale: 'A radical differentiator that proves the brand’s commitment to substance over vanity.',
    mvpRecommendation: 'P1_FAST_FOLLOW',
    currentPriority: 'P1_FAST_FOLLOW',
    effort: 'MEDIUM',
    impact: 'HIGH',
    riceScore: {
      reach: 9,
      impact: 4.2,
      confidence: 0.75,
      effort: 3.0,
      calculatedScore: 9.45,
    },
    risksAndPitfalls: [
      'High user resistance if 100% blind; attraction remains a mandatory biological requirement for romantic connection.',
      'Catfishing and trust anxiety if photos are completely invisible.'
    ],
    countermeasures: [
      'Use a "Soft Focus / Stylized Silhouette" rather than blacked-out boxes.',
      'Make photo reveal happen swiftly (after 3 meaningful reciprocal messages) or offer an opt-in "Slow Reveal Mode".'
    ],
    metricsToTrack: [
      'Drop-off rate at first unblur stage',
      'Message exchange depth (messages sent before unblur).'
    ],
    technicalComplexity: 'Client-side CSS blur filters + chat message counter triggering unblur state.',
    whyTinderCantCopyEasily: 'Tinder users expect instant visual gratification.'
  },
  {
    id: 'feat_ai_date_prep',
    name: 'AI Date Prep Briefings & Icebreakers',
    category: 'anti_swipe',
    categoryLabel: 'Reducing Shallow Swipes',
    summary: 'Tailored conversation starters and shared-value date prompts generated before the first meeting or chat opener.',
    problemSolved: '90% of dating app chats die at "Hey, how was your weekend?" due to creative conversational exhaustion.',
    strategicRationale: 'Empowers users to break through awkwardness instantly with meaningful, customized prompts.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'HIGH',
    riceScore: {
      reach: 8.5,
      impact: 4.5,
      confidence: 0.9,
      effort: 1.6,
      calculatedScore: 21.5,
    },
    risksAndPitfalls: [
      'Generic robotic prompts that feel scripted.',
      'Over-reliance on AI stripping personal authenticity.'
    ],
    countermeasures: [
      'Ground prompts in specific overlapping passions (e.g. indie film directors, sourdough baking, bouldering).',
      'Provide 3 distinct vibes: "Playful & Witty", "Values Deep-Dive", "Low-Key Cozy".'
    ],
    metricsToTrack: [
      'Chat Response Rate (Target: >68% vs industry average 18%)',
      'Time to First Off-App Date Request.'
    ],
    technicalComplexity: 'LLM prompt engine using mutual profile intersections.',
    whyTinderCantCopyEasily: 'Requires deep profile values dataset to generate non-cliche prompts.'
  },

  // CATEGORY 3: Trust & safety upgrades
  {
    id: 'feat_ai_red_flag_detection',
    name: 'AI Real-Time Chat Flag & Safety Insight',
    category: 'trust_safety',
    categoryLabel: 'Trust & Safety Upgrades',
    summary: 'Opt-in private tool that flags manipulative language, boundary violations, or love-bombing directly to the user (not moderators).',
    problemSolved: 'Daters often struggle to recognize subtle manipulation, gaslighting, or aggressive pressure in early messaging.',
    strategicRationale: 'Positions the app as an empowering emotional ally, especially for women and vulnerable daters.',
    mvpRecommendation: 'P1_FAST_FOLLOW',
    currentPriority: 'P1_FAST_FOLLOW',
    effort: 'MEDIUM',
    impact: 'HIGH',
    riceScore: {
      reach: 8,
      impact: 4.0,
      confidence: 0.8,
      effort: 2.5,
      calculatedScore: 10.24,
    },
    risksAndPitfalls: [
      'False positives misinterpreting innocent jokes or sarcasm.',
      'Privacy concerns over AI scanning private messages.'
    ],
    countermeasures: [
      'Strict opt-in status; user explicitly enables "Aura Communication Advisor".',
      'Client-side or ephemeral zero-retention analysis; gentle nudges ("This seems like high-pressure pacing. How does it feel to you?").'
    ],
    metricsToTrack: [
      'Safety Nudge Helpfulness Rating (>85% positive)',
      'Reported Harassment Incident Reduction.'
    ],
    technicalComplexity: 'LLM text classifier with contextual sentiment and boundary analysis.',
    whyTinderCantCopyEasily: 'Legacy platforms rely on blunt keyword moderation rather than empathetic psychological coaching.'
  },
  {
    id: 'feat_vouching_system',
    name: 'Friend Vouching & Endorsement System',
    category: 'trust_safety',
    categoryLabel: 'Trust & Safety Upgrades',
    summary: 'Trusted friends can privately confirm identity, share "green flags", and write heartwarming 1-sentence character references.',
    problemSolved: 'Strangers online carry zero social proof; anyone can fabricate a charming persona.',
    strategicRationale: 'Creates strong viral acquisition loops (users invite 2 friends to vouch for them) while boosting trust.',
    mvpRecommendation: 'P1_FAST_FOLLOW',
    currentPriority: 'P1_FAST_FOLLOW',
    effort: 'MEDIUM',
    impact: 'VERY_HIGH',
    riceScore: {
      reach: 9,
      impact: 4.4,
      confidence: 0.85,
      effort: 2.8,
      calculatedScore: 12.0,
    },
    risksAndPitfalls: [
      'Friction if single users feel awkward asking friends for reviews.',
      'Spam or joke vouches degrading profile seriousness.'
    ],
    countermeasures: [
      'Make vouching optional, but reward vouched profiles with a distinguished "Community Endorsed" badge.',
      'Pre-structured vouch prompts ("What is their undisputed superpower in friendships?").'
    ],
    metricsToTrack: [
      'K-Factor (Viral invitations sent per new user signup)',
      'Match acceptance on vouched vs unvouched profiles.'
    ],
    technicalComplexity: 'SMS / Magic Link guest flow + endorsement moderation & display cards.',
    whyTinderCantCopyEasily: 'Tinder users often prefer discretion; Aura’s community celebrates wholesome authenticity.'
  },
  {
    id: 'feat_ongoing_verification',
    name: 'Ongoing Liveness & Authenticity Checks',
    category: 'trust_safety',
    categoryLabel: 'Trust & Safety Upgrades',
    summary: 'Periodic 3D selfie liveness checks and age confirmation to ensure zero catfishing, bots, or inactive zombie profiles.',
    problemSolved: 'Dating apps are inundated with crypto scammers, bots, and 5-year-old stale photos.',
    strategicRationale: 'Foundational baseline for safety; essential for high-trust user demographics.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'HIGH',
    riceScore: {
      reach: 10,
      impact: 4.0,
      confidence: 0.95,
      effort: 2.0,
      calculatedScore: 19.0,
    },
    risksAndPitfalls: [
      'Verification failure on certain camera hardware or lighting.',
      'Drop-off during KYC-like selfie check.'
    ],
    countermeasures: [
      'Use lightweight browser pose checks or turnkey verification providers (e.g. Persona/Stripe Identity).',
      'Provide instant badge upon completion.'
    ],
    metricsToTrack: [
      'Verified Profile Rate (>92% of active users)',
      'Zero-bot report incidents.'
    ],
    technicalComplexity: 'Webcam liveness pose detection + photo biometric matching.',
    whyTinderCantCopyEasily: 'Tinder has blue checks, but rarely purges stale/inactive ghost accounts that artificially pad MAU numbers.'
  },

  // CATEGORY 4: Post-match experience
  {
    id: 'feat_post_date_feedback',
    name: 'Post-Date Structured Feedback Loop',
    category: 'post_match',
    categoryLabel: 'Post-Match Experience',
    summary: 'Gentle, private post-date questionnaire ("Did their energy match their profile?", "Felt safe & respected?") to retrain the algorithm.',
    problemSolved: 'Current dating algorithms only know if you matched and messaged, but are blind to whether the real-world date was magical or dreadful.',
    strategicRationale: 'Closes the offline-to-online feedback loop, punishing bad actors and rewarding genuinely courteous daters.',
    mvpRecommendation: 'P1_FAST_FOLLOW',
    currentPriority: 'P1_FAST_FOLLOW',
    effort: 'LOW',
    impact: 'VERY_HIGH',
    riceScore: {
      reach: 7.5,
      impact: 4.5,
      confidence: 0.85,
      effort: 1.8,
      calculatedScore: 15.9,
    },
    risksAndPitfalls: [
      'Users feeling burdened by post-date surveys.',
      'Vindictive negative feedback from rejected dates.'
    ],
    countermeasures: [
      'Keep it to a 2-tap micro-flow (15 seconds total).',
      'Use non-punitive, objective metrics ("Great person, just not romantic chemistry" vs safety red flags).'
    ],
    metricsToTrack: [
      'Feedback Submission Rate (>40% of first dates)',
      'Algorithm prediction accuracy on subsequent recommendations.'
    ],
    technicalComplexity: 'Automated post-meeting trigger notification + scoring pipeline.',
    whyTinderCantCopyEasily: 'Tinder has no awareness of when dates occur and no incentive to improve offline matching accuracy.'
  },
  {
    id: 'feat_relationship_checkins',
    name: 'Early Relationship Health Check-ins',
    category: 'post_match',
    categoryLabel: 'Post-Match Experience',
    summary: 'Prompt-based guidance and co-reflection tools for matches entering weeks 2–8 of dating to foster open communication.',
    problemSolved: 'Early relationships collapse over unspoken expectations, communication style clashes, or unaligned exclusivity timelines.',
    strategicRationale: 'Extends Aura’s relationship value proposition beyond initial connection into sustainable relationship longevity.',
    mvpRecommendation: 'P2_SCALE',
    currentPriority: 'P2_SCALE',
    effort: 'HIGH',
    impact: 'MEDIUM',
    riceScore: {
      reach: 5,
      impact: 3.5,
      confidence: 0.7,
      effort: 3.5,
      calculatedScore: 3.5,
    },
    risksAndPitfalls: [
      'App being deleted once users enter a relationship.',
      'Feeling invasive or overly prescriptive in private romances.'
    ],
    countermeasures: [
      'Position as "Aura Couples Studio" or voluntary relationship toolkit.',
      'Potential subscription tier / wedding & anniversary celebration.'
    ],
    metricsToTrack: [
      'Couples Mode Activation Rate',
      '6-Month Relationship Survival Rate.'
    ],
    technicalComplexity: 'Shared paired accounts + scheduled prompt sequences.',
    whyTinderCantCopyEasily: 'Tinder wants you single and back on the market.'
  },
  {
    id: 'feat_group_activity_matching',
    name: 'Activity & Group-Based Shared Meetings',
    category: 'post_match',
    categoryLabel: 'Post-Match Experience',
    summary: 'Match based on local shared activities (e.g. gallery walk, bouldering, cooking class, pottery) or low-pressure micro-group meetups.',
    problemSolved: '1-on-1 first dates across a table feel like high-pressure job interviews.',
    strategicRationale: 'Attracts experiential daters and introverts who connect best through shared context and side-by-side activity.',
    mvpRecommendation: 'P2_SCALE',
    currentPriority: 'P2_SCALE',
    effort: 'VERY_HIGH',
    impact: 'HIGH',
    riceScore: {
      reach: 6,
      impact: 4.0,
      confidence: 0.65,
      effort: 4.8,
      calculatedScore: 3.25,
    },
    risksAndPitfalls: [
      'Massive operational overhead coordinating physical venues and group attendance.',
      'Flake rate and cancellations ruining group dynamics.'
    ],
    countermeasures: [
      'Partner with existing local venues or ticketing platforms rather than managing logistics in-house.'
    ],
    metricsToTrack: [
      'Group Meetup Attendance Rate',
      'Post-Activity Connection Rate.'
    ],
    technicalComplexity: 'Event scheduling engine, venue ticketing integration, multi-user RSVP state.',
    whyTinderCantCopyEasily: 'High operational friction requires community trust and local curation.'
  },

  // CATEGORY 5: Anti-burnout / mental health
  {
    id: 'feat_pause_nudges',
    name: 'Anti-Compulsive Usage Pause Nudges',
    category: 'anti_burnout',
    categoryLabel: 'Anti-Burnout & Well-being',
    summary: 'Gentle mindful pauses and reflection prompts if the user is checking the app obsessively or exhibiting anxiety loops.',
    problemSolved: 'Dating apps trigger slot-machine neurochemical addiction, leading to cynicism, self-doubt, and emotional exhaustion.',
    strategicRationale: 'Creates supreme user loyalty and mental wellness credibility; explicitly prioritizes user health over empty screen time.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'HIGH',
    riceScore: {
      reach: 10,
      impact: 4.2,
      confidence: 0.9,
      effort: 1.2,
      calculatedScore: 31.5,
    },
    risksAndPitfalls: [
      'Feeling condescending if poorly copywritten.',
      'Accidentally interrupting active high-intent conversations.'
    ],
    countermeasures: [
      'Warm, non-judgmental tone ("You’ve reviewed today’s curated connections. Take time to breathe and live in the real world.").',
      'Never block chat replies; only nudge after reviewing the daily queue.'
    ],
    metricsToTrack: [
      'User Sentiment NPS on App Wellbeing (+60 points vs competitor average of -14)',
      'Intentional Return-to-App Consistency.'
    ],
    technicalComplexity: 'Session time tracker + modal state engine.',
    whyTinderCantCopyEasily: 'Directly conflicts with Tinder’s ad-impression and screen-time metrics.'
  },
  {
    id: 'feat_transparent_algo',
    name: 'Transparent Matchmaking Controls',
    category: 'anti_burnout',
    categoryLabel: 'Anti-Burnout & Well-being',
    summary: 'User-controlled algorithmic levers: toggle between "Long-term Compatibility Anchor", "Values Overlap", or "Serendipitous Exploration".',
    problemSolved: 'Users feel trapped in a black-box algorithm optimizing for engagement tricks rather than their stated dating desires.',
    strategicRationale: 'Total transparency builds high agency and respect, demystifying the matchmaking process.',
    mvpRecommendation: 'P0_MUST',
    currentPriority: 'P0_MUST',
    effort: 'LOW',
    impact: 'HIGH',
    riceScore: {
      reach: 9.5,
      impact: 4.2,
      confidence: 0.9,
      effort: 1.4,
      calculatedScore: 25.6,
    },
    risksAndPitfalls: [
      'Users over-constraining filters and creating zero-match scenarios in small cities.'
    ],
    countermeasures: [
      'Visual density gauge showing available pool as levers move.',
      'Smart defaults calibrated during onboarding.'
    ],
    metricsToTrack: [
      'Settings adjustment frequency',
      'Match satisfaction across algorithm mode selections.'
    ],
    technicalComplexity: 'Dynamic filter weightings applied to matching query generator.',
    whyTinderCantCopyEasily: 'Tinder’s ELO/desirability score is a guarded commercial secret used to drive in-app purchases.'
  }
];

export const DEMO_USER_PERSONA: UserPersona = {
  id: 'user_claire',
  name: 'Claire Vance',
  age: 28,
  location: 'San Francisco, CA',
  occupation: 'Architectural Restorer & Ceramicist',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  values: {
    conflictStyle: 'Collaborative Talker',
    lifestylePace: 'Slow living & Deep focus',
    familyPlans: 'Open to children',
    emotionalAvailability: 'High / Ready for anchor',
    coreHobbies: ['Ceramics studio', 'Coastal hiking', 'Independent bookstore crawls', 'Japanese green tea'],
    loveLanguage: 'Quality Time'
  },
  attachmentStyle: 'Secure',
  bioQuote: 'Looking for someone who brings quiet calm into a noisy world, values deep conversation over endless small talk, and loves a restorative weekend coffee.',
  dealbreakers: ['Smoking', 'Emotionally closed-off', 'Hyper-busy hustle culture without boundary']
};

export const DEMO_MATCH_CANDIDATES: UserPersona[] = [
  {
    id: 'user_julian',
    name: 'Julian Mercer',
    age: 30,
    location: 'San Francisco (Mission District)',
    occupation: 'Documentary Sound Designer & Essayist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    values: {
      conflictStyle: 'Direct & Gentle',
      lifestylePace: 'Slow living & Deep focus',
      familyPlans: 'Open to children',
      emotionalAvailability: 'High / Ready for anchor',
      coreHobbies: ['Field audio recording', 'Indie cinema', 'Vinyl hunting', 'Sunday cooking'],
      loveLanguage: 'Quality Time'
    },
    attachmentStyle: 'Secure',
    bioQuote: 'I find joy in subtle sounds, well-designed spaces, and meals that stretch over two hours. Believer in intentional pacing.',
    dealbreakers: ['Compulsive phone checking', 'Unchecked cynicism']
  },
  {
    id: 'user_marcus',
    name: 'Marcus Chen',
    age: 29,
    location: 'Oakland, CA',
    occupation: 'Sustainable Landscape Architect',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    values: {
      conflictStyle: 'Needs Cool-down',
      lifestylePace: 'Balanced Rhythm',
      familyPlans: 'Definitely children',
      emotionalAvailability: 'Reflective / Steady pacing',
      coreHobbies: ['Native plant cultivation', 'Trail running', 'Woodworking', 'Coffee roasting'],
      loveLanguage: 'Acts of Service'
    },
    attachmentStyle: 'Securely Exploring',
    bioQuote: 'Designing spaces that breathe. Looking for an authentic partner to share farmers market mornings and honest evening reflections.',
    dealbreakers: ['Passive-aggressive communication', 'Extreme consumerism']
  },
  {
    id: 'user_elena',
    name: 'Elena Rostova',
    age: 28,
    location: 'Berkeley, CA',
    occupation: 'Bioethics Researcher & Cellist',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    values: {
      conflictStyle: 'Direct & Gentle',
      lifestylePace: 'Slow living & Deep focus',
      familyPlans: 'Undecided / Pet parent',
      emotionalAvailability: 'High / Ready for anchor',
      coreHobbies: ['Chamber music', 'Philosophical reading', 'Botanical drawing', 'Backpacking'],
      loveLanguage: 'Words of Affirmation'
    },
    attachmentStyle: 'Secure',
    bioQuote: 'Deeply curious about ethics, human connection, and how we build lives with emotional integrity.',
    dealbreakers: ['Lack of curiosity', 'Avoidance of hard conversations']
  }
];
