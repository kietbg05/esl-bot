"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  Clipboard,
  Eraser,
  Lightbulb,
  MessageSquareText,
  MousePointerClick,
  Send,
  Sparkles,
  UserRound,
  Wand2
} from "lucide-react";
import {
  buildTeacherAssistedPrompt,
  createOpeningMessage,
  cryptoId,
  formatTime,
  generateDemoBotResponse,
  sessionScripts,
  summarizeLocalTranscript
} from "@/lib/krashen-engine";
import type { Message, SessionType, Student } from "@/lib/types";
import type { BotResponse } from "@/lib/types";

type Mode = "demo" | "assisted";

const sampleStudentLines: Record<SessionType, string[]> = {
  passions: [
    "I want bake cake with my sister.",
    "I like music because it is calm."
  ],
  favorites: [
    "My favorite color is blue because it remind me ocean.",
    "I prefer funny movies more than action movies."
  ],
  environment: [
    "I live in apartment near school.",
    "There is a small desk between my bed and window."
  ],
  "daily-practice": [
    "Yesterday I go to the store after school.",
    "Although it is difficult, I want try again."
  ]
};

export function StudentChat({ student }: { student: Student }) {
  const [mode, setMode] = useState<Mode>("demo");
  const [sessionType, setSessionType] = useState<SessionType>("passions");
  const [messages, setMessages] = useState<Message[]>([]);
  const [lastInsight, setLastInsight] = useState<BotResponse | null>(null);
  const [draft, setDraft] = useState("");
  const [teacherReply, setTeacherReply] = useState("");
  const [pendingAssisted, setPendingAssisted] = useState(false);
  const [copyStatus, setCopyStatus] = useState("Copy prompt");

  const storageKey = `krashen-chat:${student.id}:${sessionType}`;
  const assistedPrompt = useMemo(
    () => buildTeacherAssistedPrompt(student, sessionType),
    [student, sessionType]
  );
  const transcriptSummary = useMemo(() => summarizeLocalTranscript(messages), [messages]);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      setMessages(JSON.parse(saved) as Message[]);
      setLastInsight(null);
      setPendingAssisted(false);
      return;
    }

    setMessages([createOpeningMessage(sessionType)]);
    setLastInsight(null);
    setPendingAssisted(false);
  }, [sessionType, storageKey]);

  useEffect(() => {
    if (messages.length > 0) {
      window.localStorage.setItem(storageKey, JSON.stringify(messages));
    }
  }, [messages, storageKey]);

  function sendStudentMessage() {
    const trimmed = draft.trim();
    if (!trimmed) return;

    const studentMessage: Message = {
      id: cryptoId(),
      role: "student",
      content: trimmed,
      timestamp: formatTime()
    };

    setDraft("");

    if (mode === "assisted") {
      setMessages((current) => [...current, studentMessage]);
      setLastInsight({
        response: "Waiting for the teacher to paste an AI-assisted reply.",
        detectedErrors: [],
        newVocabulary: student.targetVocabulary.slice(0, 2).map((item) => item.word),
        engagementScore: 0,
        suggestedNextTopic: student.favoriteTopics[0] ?? "student interests"
      });
      setPendingAssisted(true);
      return;
    }

    const response = generateDemoBotResponse(student, trimmed, sessionType, messages);
    const botMessage: Message = {
      id: cryptoId(),
      role: "bot",
      content: response.response,
      timestamp: formatTime()
    };

    setLastInsight(response);
    setMessages((current) => [...current, studentMessage, botMessage]);
  }

  function addTeacherReply() {
    const trimmed = teacherReply.trim();
    if (!trimmed) return;

    setMessages((current) => [
      ...current,
      {
        id: cryptoId(),
        role: "bot",
        content: trimmed,
        timestamp: formatTime()
      }
    ]);
    setTeacherReply("");
    setPendingAssisted(false);
  }

  function resetSession() {
    const opening = createOpeningMessage(sessionType);
    setMessages([opening]);
    setLastInsight(null);
    setPendingAssisted(false);
    window.localStorage.setItem(storageKey, JSON.stringify([opening]));
  }

  async function copyPrompt() {
    const prompt = `${assistedPrompt}

Current transcript:
${transcriptSummary.transcriptLines.join("\n")}

Write the next bot reply only.`;

    await navigator.clipboard.writeText(prompt);
    setCopyStatus("Copied");
    window.setTimeout(() => setCopyStatus("Copy prompt"), 1600);
  }

  return (
    <main className="app-shell py-8">
      <Link
        className="focus-ring mb-5 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-ink/65 transition hover:bg-white hover:text-ink"
        href={`/teacher/students/${student.id}`}
      >
        <ArrowLeft size={17} aria-hidden="true" />
        Back to student profile
      </Link>

      <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft">
          <header className="border-b border-ink/10 bg-paper p-5">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-moss">
                  Practice with {student.name.split(" ")[0]}'s ESL coach
                </p>
                <h1 className="text-2xl font-bold text-ink">{student.name}</h1>
                <p className="mt-1 text-sm text-ink/60">
                  {student.level} - {sessionScripts[sessionType].title}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-moss">
                    {getSessionProgress(sessionType)}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink/55">
                    Text-first MVP
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  className={`focus-ring rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    mode === "demo"
                      ? "bg-ink text-white"
                      : "border border-ink/10 bg-white text-ink/70 hover:text-ink"
                  }`}
                  type="button"
                  onClick={() => setMode("demo")}
                >
                  Demo Mode
                </button>
                <button
                  className={`focus-ring rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    mode === "assisted"
                      ? "bg-ink text-white"
                      : "border border-ink/10 bg-white text-ink/70 hover:text-ink"
                  }`}
                  type="button"
                  onClick={() => setMode("assisted")}
                >
                  Teacher-Assisted
                </button>
              </div>
            </div>
          </header>

          <div className="h-[520px] overflow-y-auto bg-white p-5">
            <div className="space-y-4">
              {messages.map((message) => (
                <ChatBubble key={message.id} message={message} />
              ))}
              {pendingAssisted ? (
                <div className="rounded-xl border border-dashed border-coral/40 bg-coral/5 p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-coral">
                    <Wand2 size={17} aria-hidden="true" />
                    Waiting for teacher-assisted reply
                  </div>
                  <textarea
                    className="focus-ring min-h-24 w-full resize-y rounded-lg border border-ink/10 bg-white p-3 text-sm leading-6 text-ink"
                    placeholder="Paste a response from Claude, ChatGPT, or Gemini here."
                    value={teacherReply}
                    onChange={(event) => setTeacherReply(event.target.value)}
                  />
                  <button
                    className="focus-ring mt-3 inline-flex items-center gap-2 rounded-lg bg-coral px-3 py-2 text-sm font-semibold text-white transition hover:bg-ink"
                    type="button"
                    onClick={addTeacherReply}
                  >
                    <Send size={16} aria-hidden="true" />
                    Add bot reply
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          <footer className="border-t border-ink/10 bg-paper p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
              Try a demo line
            </p>
            <div className="mb-3 flex flex-wrap gap-2">
              {sampleStudentLines[sessionType].map((line) => (
                <button
                  key={line}
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink/65 transition hover:text-moss"
                  type="button"
                  onClick={() => setDraft(line)}
                >
                  <MousePointerClick size={13} aria-hidden="true" />
                  {line}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <input
                className="focus-ring min-w-0 flex-1 rounded-lg border border-ink/10 bg-white px-4 py-3 text-ink"
                placeholder="Type a student answer..."
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    sendStudentMessage();
                  }
                }}
              />
              <button
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-semibold text-white transition hover:bg-moss"
                type="button"
                onClick={sendStudentMessage}
              >
                <Send size={18} aria-hidden="true" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </footer>
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-ink/10 bg-ink p-5 text-white shadow-soft">
            <div className="mb-3 flex items-center gap-2 text-paper">
              <Sparkles size={19} aria-hidden="true" />
              <h2 className="font-bold">Live tutor insight</h2>
            </div>
            {lastInsight ? (
              <div className="space-y-3">
                <InsightLine
                  label="Recast"
                  value={
                    lastInsight.detectedErrors.length > 0
                      ? lastInsight.detectedErrors.join(", ")
                      : "No major error detected"
                  }
                />
                <InsightLine
                  label="New language"
                  value={
                    lastInsight.newVocabulary.length > 0
                      ? lastInsight.newVocabulary.slice(0, 2).join(", ")
                      : "Keep practicing known language"
                  }
                />
                <InsightLine
                  label="Next topic"
                  value={lastInsight.suggestedNextTopic}
                />
                {lastInsight.engagementScore > 0 ? (
                  <div className="rounded-xl bg-white/8 p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">
                      Engagement
                    </p>
                    <div className="mt-2 h-2 rounded-full bg-white/15">
                      <div
                        className="h-2 rounded-full bg-coral"
                        style={{ width: `${Math.min(lastInsight.engagementScore * 10, 100)}%` }}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-sm leading-6 text-white/70">
                Send a sample student answer. This panel will show what the
                tutor can learn from one exchange.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
            <div className="mb-3 flex items-center gap-2 text-coral">
              <Lightbulb size={19} aria-hidden="true" />
              <h2 className="text-lg font-bold text-ink">Demo script</h2>
            </div>
            <ol className="space-y-3 text-sm leading-6 text-ink/70">
              <li>1. Click a sample sentence below the chat box.</li>
              <li>2. Send it and watch the bot model the correct form naturally.</li>
              <li>3. Point out that the tutor sees this later in the report.</li>
            </ol>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
            <h2 className="mb-3 text-lg font-bold">Session setup</h2>
            <label className="mb-2 block text-sm font-semibold text-ink/65" htmlFor="session">
              Conversation type
            </label>
            <select
              className="focus-ring w-full rounded-lg border border-ink/10 bg-paper px-3 py-3 text-sm font-semibold text-ink"
              id="session"
              value={sessionType}
              onChange={(event) => setSessionType(event.target.value as SessionType)}
            >
              <option value="passions">Onboarding 1: Passions</option>
              <option value="favorites">Onboarding 2: Favorites</option>
              <option value="environment">Onboarding 3: Environment</option>
              <option value="daily-practice">Daily Practice</option>
            </select>
            <p className="mt-3 text-sm leading-6 text-ink/60">
              {sessionScripts[sessionType].focus}
            </p>
            <button
              className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-ink/10 px-3 py-3 text-sm font-semibold transition hover:border-coral/40 hover:text-coral"
              type="button"
              onClick={resetSession}
            >
              <Eraser size={17} aria-hidden="true" />
              Reset this session
            </button>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
            <h2 className="mb-3 text-lg font-bold">i+1 targets</h2>
            <p className="mb-4 text-sm leading-6 text-ink/60">
              The demo introduces at most two new words so the conversation
              stays slightly challenging, not overwhelming.
            </p>
            <div className="space-y-3">
              {student.targetVocabulary.map((item) => (
                <div key={item.word} className="rounded-xl bg-paper p-3">
                  <div className="font-semibold text-ink">{item.word}</div>
                  <div className="text-xs font-semibold text-moss">{item.level}</div>
                  <p className="mt-2 text-sm leading-6 text-ink/60">{item.examples[0]}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-ink p-5 text-white shadow-soft">
            <div className="mb-3 flex items-center gap-2">
              <Clipboard size={18} aria-hidden="true" />
              <h2 className="font-bold">Teacher-assisted prompt</h2>
            </div>
            <p className="text-sm leading-6 text-white/70">
              For this no-cost MVP, paste the copied prompt into Claude,
              ChatGPT, or Gemini. In production, this step becomes automatic
              through an API.
            </p>
            <button
              className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
              type="button"
              onClick={copyPrompt}
            >
              <Clipboard size={16} aria-hidden="true" />
              {copyStatus}
            </button>
          </section>
        </aside>
      </section>
    </main>
  );
}

function getSessionProgress(sessionType: SessionType) {
  if (sessionType === "passions") return "Onboarding 1 of 3";
  if (sessionType === "favorites") return "Onboarding 2 of 3";
  if (sessionType === "environment") return "Onboarding 3 of 3";
  return "Daily practice";
}

function InsightLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/8 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">
        {label}
      </p>
      <p className="mt-1 text-sm leading-6 text-white/84">{value}</p>
    </div>
  );
}

function ChatBubble({ message }: { message: Message }) {
  const isBot = message.role === "bot";

  return (
    <div className={`flex gap-3 ${isBot ? "justify-start" : "justify-end"}`}>
      {isBot ? (
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-moss/10 text-moss">
          <Bot size={18} aria-hidden="true" />
        </span>
      ) : null}
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-6 ${
          isBot ? "bg-paper text-ink" : "bg-ink text-white"
        }`}
      >
        <div className="mb-1 flex items-center gap-2 text-xs opacity-70">
          {isBot ? <MessageSquareText size={13} aria-hidden="true" /> : <UserRound size={13} aria-hidden="true" />}
          <span>{isBot ? "Krashen Bot" : "Student"}</span>
          <span>{message.timestamp}</span>
        </div>
        {message.content}
      </div>
    </div>
  );
}
