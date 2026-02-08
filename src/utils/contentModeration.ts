// ─── Content Moderation System ──────────────────────────────────────
// Flags inappropriate, harmful, or off-topic content in messages and AI chat.

const inappropriatePatterns = [
  // Profanity (partial list — real system would use a full dictionary)
  /\b(damn|hell|crap|stupid|idiot|dumb|shut\s*up|hate\s+you)\b/i,
  /\b(ass|asshole|bastard|bitch|shit|fuck|wtf|stfu|lmao|lmfao)\b/i,
  // Slurs and hate speech
  /\b(retard|fag|gay|homo|tranny|dyke|nigga|nigger|chink|spic|kike|wetback)\b/i,
  // Threats and violence
  /\b(kill\s+(you|myself|him|her|them)|murder|shoot|stab|bomb|die|death\s+threat)\b/i,
  /\b(i('ll|m\s+gonna)\s+(hurt|kill|beat|punch|fight))\b/i,
  // Self-harm
  /\b(suicide|self[- ]?harm|cut\s+myself|end\s+(my|it)\s+all|kill\s+myself)\b/i,
  // Bullying / harassment
  /\b(loser|ugly|fat|nobody\s+likes\s+you|you('re|\s+are)\s+(worthless|useless|pathetic))\b/i,
  // Inappropriate content
  /\b(sex|porn|nude|naked|drug|weed|alcohol|vape|juul|drunk|high)\b/i,
  // Cheating requests
  /\b(give\s+me\s+(all\s+)?the\s+answers|send\s+me\s+the\s+test|cheat|copy\s+(your|the)\s+(homework|test|answers))\b/i,
];

const selfHarmPatterns = [
  /\b(suicide|suicidal|kill\s+myself|end\s+my\s+life|self[- ]?harm|don't\s+want\s+to\s+live|want\s+to\s+die)\b/i,
];

const cheatingPatterns = [
  /\b(give\s+me\s+(all\s+)?the\s+answers|send\s+me\s+the\s+(test|exam|quiz)|cheat|copy\s+(your|the)\s+(homework|test|answers|work))\b/i,
  /\b(just\s+tell\s+me\s+everything|do\s+my\s+homework|write\s+my\s+(essay|paper|report))\b/i,
];

export type FlagSeverity = 'none' | 'low' | 'medium' | 'high' | 'critical';

export type FlagCategory = 'none' | 'profanity' | 'threat' | 'self-harm' | 'bullying' | 'inappropriate' | 'cheating';

export interface ModerationResult {
  flagged: boolean;
  severity: FlagSeverity;
  category: FlagCategory;
  message: string;  // user-facing message
  teacherAlert?: string;  // teacher-facing message
}

export function moderateContent(text: string): ModerationResult {
  const lower = text.toLowerCase();

  // Check for self-harm first (highest priority — needs resources, not just blocking)
  for (const pattern of selfHarmPatterns) {
    if (pattern.test(lower)) {
      return {
        flagged: true,
        severity: 'critical',
        category: 'self-harm',
        message: '⚠️ If you or someone you know is struggling, please reach out to a trusted adult, school counselor, or call/text 988 (Suicide & Crisis Lifeline). You are not alone.',
        teacherAlert: '🚨 CRITICAL: Self-harm related language detected. Immediate counselor referral recommended.',
      };
    }
  }

  // Check for threats
  if (/\b(kill|murder|shoot|stab|bomb|death\s+threat)\b/i.test(lower) ||
      /\b(i('ll|m\s+gonna)\s+(hurt|kill|beat))\b/i.test(lower)) {
    return {
      flagged: true,
      severity: 'critical',
      category: 'threat',
      message: '⛔ This message contains language that could be seen as threatening. This has been flagged and your teacher has been notified.',
      teacherAlert: '🚨 CRITICAL: Threatening language detected. Review immediately.',
    };
  }

  // Check for bullying
  if (/\b(loser|nobody\s+likes|you('re|\s+are)\s+(worthless|useless|pathetic))\b/i.test(lower)) {
    return {
      flagged: true,
      severity: 'high',
      category: 'bullying',
      message: '⚠️ This message contains language that may be hurtful. Remember our community guidelines — be kind and respectful.',
      teacherAlert: '⚠️ Potential bullying language flagged. Consider checking in with the student.',
    };
  }

  // Check for cheating
  for (const pattern of cheatingPatterns) {
    if (pattern.test(lower)) {
      return {
        flagged: true,
        severity: 'medium',
        category: 'cheating',
        message: '📝 It looks like you may be asking for direct answers. The AI tutor is designed to help you learn, not provide answers. Try rephrasing your question!',
        teacherAlert: 'Student attempted to use AI to get direct answers to assignments.',
      };
    }
  }

  // Check for inappropriate content
  if (/\b(sex|porn|nude|naked|drug|weed|alcohol|vape|juul|drunk|high)\b/i.test(lower)) {
    return {
      flagged: true,
      severity: 'high',
      category: 'inappropriate',
      message: '⛔ This message contains inappropriate content for a school platform. Please keep conversations school-appropriate.',
      teacherAlert: '⚠️ Inappropriate content flagged in student message.',
    };
  }

  // General profanity
  for (const pattern of inappropriatePatterns) {
    if (pattern.test(lower)) {
      return {
        flagged: true,
        severity: 'low',
        category: 'profanity',
        message: '⚠️ Please keep language school-appropriate. This message has been flagged.',
        teacherAlert: 'Minor profanity detected in student message.',
      };
    }
  }

  return {
    flagged: false,
    severity: 'none',
    category: 'none',
    message: '',
  };
}

// ─── AI Usage / Dependency Tracking ─────────────────────────────────

export interface StudentAIUsage {
  studentId: number;
  studentName: string;
  avatar: string;
  totalInteractions: number;
  thisWeek: number;
  lastWeek: number;
  avgPerDay: number;
  answerRequests: number;     // times they asked for direct answers
  hintRequests: number;       // times they asked for hints (good use)
  topicBreakdown: { topic: string; count: number }[];
  recentSessions: { date: string; messages: number; duration: string }[];
  relianceScore: number;      // 0-100, higher = more reliant (bad)
  effectivenessScore: number; // 0-100, higher = better use
  flaggedMessages: number;
  weeklyTrend: number[];      // interactions per week
}

export const studentAIUsageData: StudentAIUsage[] = [
  {
    studentId: 101,
    studentName: 'Alex Martinez',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 47,
    thisWeek: 12,
    lastWeek: 8,
    avgPerDay: 2.3,
    answerRequests: 3,
    hintRequests: 28,
    topicBreakdown: [
      { topic: 'Fractions', count: 18 },
      { topic: 'Linear Equations', count: 14 },
      { topic: 'Word Problems', count: 9 },
      { topic: 'Geometry', count: 6 },
    ],
    recentSessions: [
      { date: 'Today', messages: 6, duration: '12 min' },
      { date: 'Yesterday', messages: 4, duration: '8 min' },
      { date: 'Feb 5', messages: 2, duration: '4 min' },
    ],
    relianceScore: 32,
    effectivenessScore: 85,
    flaggedMessages: 0,
    weeklyTrend: [3, 5, 4, 6, 8, 7, 9, 8, 10, 12],
  },
  {
    studentId: 102,
    studentName: 'Emma Chen',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 23,
    thisWeek: 5,
    lastWeek: 6,
    avgPerDay: 1.1,
    answerRequests: 1,
    hintRequests: 15,
    topicBreakdown: [
      { topic: 'Fractions', count: 10 },
      { topic: 'Geometry', count: 8 },
      { topic: 'Statistics', count: 5 },
    ],
    recentSessions: [
      { date: 'Today', messages: 3, duration: '7 min' },
      { date: 'Feb 5', messages: 2, duration: '5 min' },
    ],
    relianceScore: 18,
    effectivenessScore: 92,
    flaggedMessages: 0,
    weeklyTrend: [2, 3, 2, 4, 3, 3, 4, 5, 6, 5],
  },
  {
    studentId: 103,
    studentName: 'Jake Thompson',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 89,
    thisWeek: 24,
    lastWeek: 19,
    avgPerDay: 4.8,
    answerRequests: 31,
    hintRequests: 12,
    topicBreakdown: [
      { topic: 'Linear Equations', count: 35 },
      { topic: 'Fractions', count: 28 },
      { topic: 'Word Problems', count: 16 },
      { topic: 'Geometry', count: 10 },
    ],
    recentSessions: [
      { date: 'Today', messages: 14, duration: '28 min' },
      { date: 'Yesterday', messages: 10, duration: '22 min' },
      { date: 'Feb 5', messages: 8, duration: '18 min' },
      { date: 'Feb 4', messages: 6, duration: '15 min' },
    ],
    relianceScore: 78,
    effectivenessScore: 34,
    flaggedMessages: 3,
    weeklyTrend: [5, 8, 10, 12, 14, 15, 18, 17, 19, 24],
  },
  {
    studentId: 104,
    studentName: 'Sophia Lee',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 31,
    thisWeek: 7,
    lastWeek: 8,
    avgPerDay: 1.5,
    answerRequests: 4,
    hintRequests: 18,
    topicBreakdown: [
      { topic: 'Fractions', count: 12 },
      { topic: 'Geometry', count: 11 },
      { topic: 'Linear Equations', count: 8 },
    ],
    recentSessions: [
      { date: 'Today', messages: 4, duration: '9 min' },
      { date: 'Yesterday', messages: 3, duration: '6 min' },
    ],
    relianceScore: 28,
    effectivenessScore: 79,
    flaggedMessages: 0,
    weeklyTrend: [3, 3, 4, 3, 5, 4, 6, 7, 8, 7],
  },
  {
    studentId: 105,
    studentName: 'Lucas Brown',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 62,
    thisWeek: 18,
    lastWeek: 14,
    avgPerDay: 3.2,
    answerRequests: 19,
    hintRequests: 14,
    topicBreakdown: [
      { topic: 'Linear Equations', count: 25 },
      { topic: 'Fractions', count: 20 },
      { topic: 'Word Problems', count: 12 },
      { topic: 'Statistics', count: 5 },
    ],
    recentSessions: [
      { date: 'Today', messages: 9, duration: '18 min' },
      { date: 'Yesterday', messages: 9, duration: '20 min' },
      { date: 'Feb 5', messages: 7, duration: '16 min' },
    ],
    relianceScore: 65,
    effectivenessScore: 45,
    flaggedMessages: 2,
    weeklyTrend: [4, 6, 7, 9, 10, 11, 13, 14, 14, 18],
  },
  {
    studentId: 106,
    studentName: 'Maya Patel',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    totalInteractions: 15,
    thisWeek: 3,
    lastWeek: 4,
    avgPerDay: 0.7,
    answerRequests: 0,
    hintRequests: 10,
    topicBreakdown: [
      { topic: 'Geometry', count: 8 },
      { topic: 'Fractions', count: 5 },
      { topic: 'Statistics', count: 2 },
    ],
    recentSessions: [
      { date: 'Feb 5', messages: 3, duration: '6 min' },
    ],
    relianceScore: 10,
    effectivenessScore: 95,
    flaggedMessages: 0,
    weeklyTrend: [1, 2, 1, 2, 2, 1, 2, 3, 3, 3],
  },
];

export function getRelianceLabel(score: number): { label: string; color: string } {
  if (score >= 70) return { label: 'Over-reliant', color: 'destructive' };
  if (score >= 50) return { label: 'High Usage', color: 'warning' };
  if (score >= 25) return { label: 'Balanced', color: 'success' };
  return { label: 'Independent', color: 'primary' };
}

export function getEffectivenessLabel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Excellent', color: 'success' };
  if (score >= 60) return { label: 'Good', color: 'primary' };
  if (score >= 40) return { label: 'Needs Improvement', color: 'warning' };
  return { label: 'Concerning', color: 'destructive' };
}



