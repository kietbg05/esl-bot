import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MessageSquareText,
  PenLine,
  SearchCheck,
  Sparkles
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

const demoScript = [
  {
    time: "0:00-0:30",
    title: "Set the promise",
    say: "This is a practice assistant for ESL tutors. Students practice between lessons, and the tutor gets a simple report for the next lesson."
  },
  {
    time: "0:30-1:15",
    title: "Show the dashboard",
    say: "Here I can see each student's level, interests, status, and what needs attention. This is built for a tutor with 5-30 students."
  },
  {
    time: "1:15-2:10",
    title: "Run the chat moment",
    say: "Watch what happens when Maya writes: I want bake cake with my sister. The bot models the correct form without saying she is wrong."
  },
  {
    time: "2:10-2:45",
    title: "Show tutor insight",
    say: "The tutor can see the recast, target vocabulary, next topic, and engagement signal. This turns practice into lesson planning data."
  },
  {
    time: "2:45-3:00",
    title: "Show the report",
    say: "At the end of the week, the tutor gets a parent-ready summary plus one concrete recommendation for the next lesson."
  }
];

const feedbackQuestions = [
  "Could you explain what this app does after seeing the demo?",
  "Would this help your students practice between lessons?",
  "Which part is most valuable: chat practice, tutor insight, or weekly report?",
  "What would stop you from using this with real students?",
  "Would you try this with 2-5 students for 30 days?",
  "If it worked, what price per student per month would feel reasonable?"
];

const successSignals = [
  "Tutor understands the product in under 3 minutes.",
  "Tutor asks how to invite a real student.",
  "Tutor wants the weekly report for parents or lesson planning.",
  "Tutor agrees to test with at least 2 students.",
  "Tutor gives a real objection you can solve."
];

export default function PilotPage() {
  return (
    <>
      <AppHeader />
      <main className="app-shell py-8">
        <section className="mb-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
            <Sparkles size={16} aria-hidden="true" />
            Pilot package
          </p>
          <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-3xl font-bold leading-tight text-ink md:text-5xl">
                Use this page to test the idea with one real ESL tutor.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
                The goal is not to impress with technology. The goal is to find
                out whether tutors understand the value, want to test it, and
                would eventually pay for it.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-semibold text-white transition hover:bg-moss"
                href="/teacher/dashboard"
              >
                Start demo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-4 py-3 font-semibold text-ink transition hover:border-moss/40 hover:text-moss"
                href="/student/maya/report"
              >
                Open report
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <Panel
              icon={<MessageSquareText size={21} aria-hidden="true" />}
              title="3-minute demo script"
              subtitle="Read this almost word-for-word. Keep it simple."
            >
              <div className="space-y-3">
                {demoScript.map((step, index) => (
                  <article key={step.title} className="rounded-xl border border-ink/10 bg-paper p-4">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-sm font-bold text-moss">
                        {index + 1}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink/55">
                        Time: {step.time}
                      </span>
                      <h3 className="font-bold text-ink">{step.title}</h3>
                    </div>
                    <p className="text-sm leading-6 text-ink/70">"{step.say}"</p>
                  </article>
                ))}
              </div>
            </Panel>

            <Panel
              icon={<PenLine size={21} aria-hidden="true" />}
              title="Feedback questions"
              subtitle="Ask these after the demo. Do not explain too much first."
            >
              <ol className="space-y-3 text-sm leading-6 text-ink/72">
                {feedbackQuestions.map((question, index) => (
                  <li key={question} className="rounded-xl bg-paper p-4">
                    <strong className="mr-2 text-moss">{index + 1}.</strong>
                    {question}
                  </li>
                ))}
              </ol>
            </Panel>
          </div>

          <aside className="space-y-6">
            <Panel
              icon={<ClipboardCheck size={21} aria-hidden="true" />}
              title="Pilot decision rule"
              subtitle="Move forward only if the tutor gives real pull."
            >
              <div className="rounded-xl bg-ink p-4 text-white">
                <p className="text-sm font-semibold leading-6">
                  Continue building database/API only if at least one tutor
                  agrees to test with real students.
                </p>
              </div>
            </Panel>

            <Panel
              icon={<SearchCheck size={21} aria-hidden="true" />}
              title="Success signals"
              subtitle="Look for behavior, not compliments."
            >
              <div className="space-y-3">
                {successSignals.map((signal) => (
                  <div key={signal} className="flex gap-3 rounded-xl bg-paper p-3 text-sm leading-6 text-ink/70">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-moss" size={18} aria-hidden="true" />
                    <span>{signal}</span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel
              icon={<Sparkles size={21} aria-hidden="true" />}
              title="Next build only after pilot"
              subtitle="Avoid building expensive features too early."
            >
              <ul className="space-y-2 text-sm leading-6 text-ink/70">
                <li>Supabase storage for real students</li>
                <li>Invite links for students</li>
                <li>API-backed AI chat</li>
                <li>Voice after text proves value</li>
              </ul>
            </Panel>
          </aside>
        </section>
      </main>
    </>
  );
}

function Panel({
  icon,
  title,
  subtitle,
  children
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="mb-4 flex gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-moss/10 text-moss">
          {icon}
        </span>
        <div>
          <h2 className="text-lg font-bold text-ink">{title}</h2>
          <p className="text-sm leading-6 text-ink/60">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
