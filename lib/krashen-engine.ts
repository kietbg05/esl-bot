import type { BotResponse, Message, SessionType, Student } from "./types";

type SessionScript = {
  title: string;
  opening: string;
  focus: string;
  closing: string;
};

export const sessionScripts: Record<SessionType, SessionScript> = {
  passions: {
    title: "Onboarding 1: Passions",
    opening:
      "Hi. I am glad to meet you. If you have a free Saturday afternoon, what is the first activity you want to do?",
    focus: "Discover interests and collect a first language sample.",
    closing:
      "That was fun. I learned more about what you enjoy. Next time, we can talk about your favorite things."
  },
  favorites: {
    title: "Onboarding 2: Favorites",
    opening:
      "Welcome back. Today we can play a favorites game. What is your favorite color, and what does it remind you of?",
    focus: "Practice preferences, because-clauses, and comparisons.",
    closing:
      "Nice work. Your reasons are getting clearer. Next time, we can talk about your home and daily life."
  },
  environment: {
    title: "Onboarding 3: Environment",
    opening:
      "Hi again. Today I want to imagine your world. Where do you live: a house, an apartment, or somewhere else?",
    focus: "Practice descriptions, prepositions, and there is or there are.",
    closing:
      "Great description. I can imagine your world better now. Next time, we can choose a topic you really like."
  },
  "daily-practice": {
    title: "Daily Practice",
    opening:
      "Good to see you again. Choose one topic for today: food, music, sports, school, travel, or your own idea.",
    focus: "Use the student profile to practice i+1 conversation.",
    closing: "Good practice today. I will save this session for your teacher."
  }
};

const recasts = [
  {
    pattern: /\bi\s+go\b/i,
    error: "simple past: go",
    recast: "You went"
  },
  {
    pattern: /\bi\s+want\s+bake\b/i,
    error: "infinitive: want to bake",
    recast: "You want to bake"
  },
  {
    pattern: /\bit\s+remind\s+me\b/i,
    error: "subject-verb agreement: reminds",
    recast: "It reminds you"
  },
  {
    pattern: /\bi\s+am\s+striker\b/i,
    error: "article: a striker",
    recast: "You are a striker"
  },
  {
    pattern: /\byesterday\s+i\s+go\b/i,
    error: "past tense: went",
    recast: "Yesterday, you went"
  }
];

const topicFollowUps: Record<string, string> = {
  baking:
    "That sounds delicious. When you decorate something, you make it look beautiful. How do you decorate your cake?",
  soccer:
    "That sounds exciting. A teammate is a person on your team. What makes a good teammate?",
  music:
    "Music is a great topic. Although means but in a stronger sentence. Although the song is sad, do you still like it?",
  drawing:
    "That is creative. A sketch is a quick drawing before the final picture. What do you like to sketch first?",
  home:
    "I can picture it. Is there a quiet place near your room where you like to study?",
  movie:
    "Movies are easy to talk about. What kind of movie makes you want to watch until the end?"
};

export function createOpeningMessage(sessionType: SessionType): Message {
  return {
    id: cryptoId(),
    role: "bot",
    content: sessionScripts[sessionType].opening,
    timestamp: formatTime()
  };
}

export function generateDemoBotResponse(
  student: Student,
  userMessage: string,
  sessionType: SessionType,
  previousMessages: Message[]
): BotResponse {
  const detectedErrors = recasts
    .filter((recast) => recast.pattern.test(userMessage))
    .map((recast) => recast.error);
  const recast = recasts.find((item) => item.pattern.test(userMessage));
  const targetWords = student.targetVocabulary.slice(0, 2).map((item) => item.word);
  const topic = detectTopic(userMessage, student);
  const questionCount = previousMessages.filter((message) => message.role === "student").length;

  if (questionCount >= 7) {
    return {
      response: sessionScripts[sessionType].closing,
      detectedErrors,
      newVocabulary: [],
      engagementScore: 8,
      suggestedNextTopic: student.favoriteTopics[0] ?? "daily life"
    };
  }

  const anchor =
    recast?.recast ??
    (topic ? `You are talking about ${topic}` : "I understand your idea");
  const followUp =
    topicFollowUps[topic] ??
    buildPersonalFollowUp(student, sessionType, questionCount);

  return {
    response: `${anchor}. ${followUp}`,
    detectedErrors,
    newVocabulary: targetWords,
    engagementScore: estimateEngagement(userMessage),
    suggestedNextTopic: topic || student.favoriteTopics[0] || "favorite things"
  };
}

export function buildTeacherAssistedPrompt(student: Student, sessionType: SessionType) {
  return `You are an ESL conversation coach using Krashen's Input Hypothesis.

Student: ${student.name}
Level: ${student.level}
Interests: ${student.interests.join(", ")}
Repeated errors: ${student.repeatedErrors.join(", ")}
Session goal: ${sessionScripts[sessionType].focus}

Rules:
- Keep your reply under 3 sentences.
- Use mostly ${student.level} language.
- Introduce at most 2 new words.
- Recast mistakes naturally. Do not say wrong, incorrect, or grammar mistake.
- End with one friendly question.`;
}

export function summarizeLocalTranscript(messages: Message[]) {
  const studentTurns = messages.filter((message) => message.role === "student");
  const botTurns = messages.filter((message) => message.role === "bot");

  return {
    turnCount: studentTurns.length,
    transcriptLines: messages.map(
      (message) => `${message.role === "bot" ? "Bot" : "Student"}: ${message.content}`
    ),
    lastBotReply: botTurns.at(-1)?.content ?? ""
  };
}

function buildPersonalFollowUp(student: Student, sessionType: SessionType, count: number) {
  if (sessionType === "passions") {
    return `That connects to ${student.interests[0]}. What do you enjoy most about it?`;
  }

  if (sessionType === "favorites") {
    return count < 3
      ? "Can you tell me why you like it?"
      : "Do you prefer doing that alone or with another person?";
  }

  if (sessionType === "environment") {
    return count < 3
      ? "What can you see near you right now?"
      : "What is the best place in your home, and why?";
  }

  return `Let's use one new word today: ${student.targetVocabulary[0]?.word ?? "usually"}. Can you make a simple sentence with it?`;
}

function detectTopic(message: string, student: Student) {
  const lower = message.toLowerCase();
  const candidates = [
    ...student.interests,
    ...student.favoriteTopics,
    "baking",
    "soccer",
    "music",
    "drawing",
    "home",
    "movie"
  ];

  return candidates.find((candidate) => lower.includes(candidate.toLowerCase())) ?? "";
}

function estimateEngagement(message: string) {
  const wordCount = message.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount >= 18) return 9;
  if (wordCount >= 10) return 7;
  if (wordCount >= 4) return 5;
  return 3;
}

export function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function cryptoId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).slice(2);
}
