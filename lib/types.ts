export type MessageRole = "student" | "bot";

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
};

export type SessionType = "passions" | "favorites" | "environment" | "daily-practice";

export type Session = {
  id: string;
  studentId: string;
  type: SessionType;
  title: string;
  startedAt: string;
  endedAt?: string;
  summary: string;
  transcript: Message[];
};

export type VocabularyItem = {
  word: string;
  level: string;
  status: "mastered" | "practicing" | "target";
  examples: string[];
};

export type Student = {
  id: string;
  name: string;
  email: string;
  level: string;
  status: "Ready for practice" | "Onboarding" | "Needs attention";
  lastActive: string;
  interests: string[];
  favoriteTopics: string[];
  repeatedErrors: string[];
  masteredVocabulary: VocabularyItem[];
  targetVocabulary: VocabularyItem[];
  progressPercent: number;
};

export type ProgressReport = {
  studentId: string;
  week: string;
  headline: string;
  strengths: string[];
  needsPractice: string[];
  newVocabulary: string[];
  nextRecommendation: string;
  parentReadySummary: string;
};

export type BotResponse = {
  response: string;
  detectedErrors: string[];
  newVocabulary: string[];
  engagementScore: number;
  suggestedNextTopic: string;
};
