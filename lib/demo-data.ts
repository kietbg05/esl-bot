import type { ProgressReport, Session, Student } from "./types";

export const students: Student[] = [
  {
    id: "maya",
    name: "Maya Johnson",
    email: "maya@example.com",
    level: "A2.3",
    status: "Ready for practice",
    lastActive: "Today",
    interests: ["baking", "Taylor Swift", "weekend movies"],
    favoriteTopics: ["desserts", "music", "school clubs"],
    repeatedErrors: ["past tense verbs", "articles before singular nouns"],
    progressPercent: 72,
    masteredVocabulary: [
      {
        word: "favorite",
        level: "A1",
        status: "mastered",
        examples: ["My favorite dessert is cheesecake."]
      },
      {
        word: "usually",
        level: "A2",
        status: "mastered",
        examples: ["I usually bake with my sister."]
      }
    ],
    targetVocabulary: [
      {
        word: "decorate",
        level: "A2+",
        status: "target",
        examples: ["I decorate the cake with fruit."]
      },
      {
        word: "although",
        level: "B1",
        status: "target",
        examples: ["Although it was hard, I enjoyed it."]
      }
    ]
  },
  {
    id: "leo",
    name: "Leo Chen",
    email: "leo@example.com",
    level: "A1.8",
    status: "Onboarding",
    lastActive: "Yesterday",
    interests: ["soccer", "Minecraft", "dogs"],
    favoriteTopics: ["sports", "games", "pets"],
    repeatedErrors: ["subject-verb agreement", "simple past questions"],
    progressPercent: 46,
    masteredVocabulary: [
      {
        word: "practice",
        level: "A1",
        status: "mastered",
        examples: ["I practice soccer after school."]
      }
    ],
    targetVocabulary: [
      {
        word: "teammate",
        level: "A2",
        status: "target",
        examples: ["My teammate passes the ball."]
      },
      {
        word: "because",
        level: "A2",
        status: "target",
        examples: ["I like soccer because it is fast."]
      }
    ]
  },
  {
    id: "sofia",
    name: "Sofia Martinez",
    email: "sofia@example.com",
    level: "B1.1",
    status: "Needs attention",
    lastActive: "3 days ago",
    interests: ["drawing", "anime", "family trips"],
    favoriteTopics: ["art", "travel", "storytelling"],
    repeatedErrors: ["present perfect", "complex sentence connectors"],
    progressPercent: 58,
    masteredVocabulary: [
      {
        word: "describe",
        level: "A2",
        status: "mastered",
        examples: ["I can describe my room."]
      }
    ],
    targetVocabulary: [
      {
        word: "sketch",
        level: "B1",
        status: "target",
        examples: ["I sketch ideas before I draw."]
      },
      {
        word: "recently",
        level: "B1",
        status: "target",
        examples: ["Recently, I have watched a new anime."]
      }
    ]
  }
];

export const sessions: Session[] = [
  {
    id: "maya-passions",
    studentId: "maya",
    type: "passions",
    title: "Onboarding 1: Passions",
    startedAt: "2026-05-12T15:30:00.000Z",
    endedAt: "2026-05-12T15:43:00.000Z",
    summary:
      "Maya warmed up quickly when talking about baking and weekend movies. She can explain simple preferences and is ready for gentle past tense practice.",
    transcript: [
      {
        id: "m1",
        role: "bot",
        content:
          "Hi Maya. If you have a free Saturday afternoon, what is the first activity you want to do?",
        timestamp: "3:30 PM"
      },
      {
        id: "m2",
        role: "student",
        content: "I want bake cake with my sister.",
        timestamp: "3:31 PM"
      },
      {
        id: "m3",
        role: "bot",
        content:
          "You want to bake a cake with your sister. That sounds warm and fun. What kind of cake do you usually make?",
        timestamp: "3:31 PM"
      }
    ]
  },
  {
    id: "maya-favorites",
    studentId: "maya",
    type: "favorites",
    title: "Onboarding 2: Favorites",
    startedAt: "2026-05-14T15:30:00.000Z",
    endedAt: "2026-05-14T15:44:00.000Z",
    summary:
      "Maya used because-clauses well and showed strong topic energy around music. Next session should introduce 'although' gently.",
    transcript: [
      {
        id: "m4",
        role: "bot",
        content:
          "Welcome back. What is your favorite color, and what does it remind you of?",
        timestamp: "3:30 PM"
      },
      {
        id: "m5",
        role: "student",
        content: "My favorite color is blue because it remind me ocean.",
        timestamp: "3:31 PM"
      },
      {
        id: "m6",
        role: "bot",
        content:
          "Blue reminds you of the ocean. I like that image. Do you like calm ocean days or big waves?",
        timestamp: "3:31 PM"
      }
    ]
  },
  {
    id: "leo-passions",
    studentId: "leo",
    type: "passions",
    title: "Onboarding 1: Passions",
    startedAt: "2026-05-15T17:00:00.000Z",
    endedAt: "2026-05-15T17:11:00.000Z",
    summary:
      "Leo answers best with short, concrete questions. Soccer and Minecraft are strong anchors for future vocabulary.",
    transcript: [
      {
        id: "l1",
        role: "bot",
        content:
          "If you have a free Saturday afternoon, what is the first activity you want to do?",
        timestamp: "5:00 PM"
      },
      {
        id: "l2",
        role: "student",
        content: "I play soccer. I am striker.",
        timestamp: "5:01 PM"
      },
      {
        id: "l3",
        role: "bot",
        content:
          "You play soccer, and you are a striker. Nice. What do you like most about scoring a goal?",
        timestamp: "5:01 PM"
      }
    ]
  }
];

export const reports: ProgressReport[] = [
  {
    studentId: "maya",
    week: "May 12-18, 2026",
    headline: "Maya is becoming more comfortable explaining her opinions.",
    strengths: [
      "Uses preference language clearly: favorite, like, usually.",
      "Responds with more detail when topics connect to baking or music.",
      "Accepted recasts naturally without losing confidence."
    ],
    needsPractice: [
      "Past tense forms such as baked, watched, went.",
      "Articles before singular nouns, such as a cake and the ocean."
    ],
    newVocabulary: ["decorate", "usually", "although"],
    nextRecommendation:
      "Use a baking topic next week and introduce although with simple contrast sentences.",
    parentReadySummary:
      "Maya practiced English through friendly conversations about baking, music, and favorite things. She is speaking with more detail and is ready for light past tense practice."
  },
  {
    studentId: "leo",
    week: "May 12-18, 2026",
    headline: "Leo is still warming up, but soccer gives him a strong speaking anchor.",
    strengths: [
      "Can answer concrete questions about sports.",
      "Uses action verbs confidently when talking about games."
    ],
    needsPractice: [
      "Longer answers with because.",
      "Subject-verb agreement in short sentences."
    ],
    newVocabulary: ["teammate", "pass", "because"],
    nextRecommendation:
      "Keep questions short and use soccer situations to practice because-clauses.",
    parentReadySummary:
      "Leo is beginning to speak more comfortably when the topic is soccer or games. Next week we will help him make longer answers with simple reasons."
  },
  {
    studentId: "sofia",
    week: "May 12-18, 2026",
    headline: "Sofia has strong ideas and needs support connecting them smoothly.",
    strengths: [
      "Uses descriptive language when discussing art.",
      "Can tell short stories about travel and family."
    ],
    needsPractice: [
      "Present perfect for recent experiences.",
      "Connectors such as although, because, and recently."
    ],
    newVocabulary: ["sketch", "recently", "although"],
    nextRecommendation:
      "Ask Sofia to describe a recent drawing and gently model present perfect sentences.",
    parentReadySummary:
      "Sofia is expressive and creative in English. She benefits from conversation topics about art and travel, with gentle support for more complex sentences."
  }
];

export function getStudent(studentId: string) {
  return students.find((student) => student.id === studentId);
}

export function getStudentSessions(studentId: string) {
  return sessions.filter((session) => session.studentId === studentId);
}

export function getStudentReport(studentId: string) {
  return reports.find((report) => report.studentId === studentId);
}
