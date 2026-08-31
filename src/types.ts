export type FeatureCategory = 
  | 'compatibility'
  | 'anti_swipe'
  | 'trust_safety'
  | 'post_match'
  | 'anti_burnout';

export type PriorityTier = 'P0_MUST' | 'P1_FAST_FOLLOW' | 'P2_SCALE' | 'PARKED';

export type EffortLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';
export type ImpactLevel = 'HIGH' | 'VERY_HIGH' | 'TRANSFORMATIVE' | 'MODERATE' | 'MEDIUM';

export interface FeatureItem {
  id: string;
  name: string;
  category: FeatureCategory;
  categoryLabel: string;
  summary: string;
  problemSolved: string;
  strategicRationale: string;
  mvpRecommendation: PriorityTier;
  currentPriority: PriorityTier;
  effort: EffortLevel;
  impact: ImpactLevel;
  riceScore: {
    reach: number; // 1-10
    impact: number; // 1-5 (1=low, 5=massive)
    confidence: number; // 0.1 - 1.0
    effort: number; // 1-5
    calculatedScore: number;
  };
  risksAndPitfalls: string[];
  countermeasures: string[];
  metricsToTrack: string[];
  technicalComplexity: string;
  whyTinderCantCopyEasily: string;
}

export interface UserPersona {
  id: string;
  name: string;
  age: number;
  location: string;
  occupation: string;
  avatar: string;
  blurredAvatar?: string;
  values: {
    conflictStyle: 'Direct & Gentle' | 'Needs Cool-down' | 'Collaborative Talker' | 'Avoidant & Reserved';
    lifestylePace: 'Slow living & Deep focus' | 'High-growth & Spontaneous' | 'Balanced Rhythm' | 'Work-centric Builder';
    familyPlans: 'Definitely children' | 'Open to children' | 'Not interested' | 'Undecided / Pet parent';
    emotionalAvailability: 'High / Ready for anchor' | 'Reflective / Steady pacing' | 'Re-entering dating with clear bounds';
    coreHobbies: string[];
    loveLanguage: 'Words of Affirmation' | 'Quality Time' | 'Acts of Service' | 'Physical Touch';
  };
  attachmentStyle: 'Secure' | 'Anxious-Leaning' | 'Avoidant-Leaning' | 'Securely Exploring';
  bioQuote: string;
  dealbreakers: string[];
}

export interface CompatibilityResult {
  compatibilityScore: number;
  headline: string;
  whyYouClick: string[];
  frictionWatchouts: string[];
  conversationStarters: string[];
  attachmentDynamic: {
    styleA: string;
    styleB: string;
    synergyScore: number;
    dynamicAnalysis: string;
    advice: string;
  };
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  analyzedFlag?: {
    flagType: 'green_flag' | 'amber_flag' | 'red_flag' | 'neutral';
    analysis: string;
    healthyAlternative?: string;
  };
}

export interface StrategyConsultationState {
  isConsulting: boolean;
  activeTopic?: string;
  conversationHistory: Array<{
    sender: 'user' | 'ai';
    text: string;
    timestamp: string;
    suggestedActions?: string[];
  }>;
}
