import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  ClipboardList,
  MessageCircle,
  Sparkles,
  Target,
  Wand2
} from "lucide-react";
import { getStudentReport, getStudentSessions } from "@/lib/demo-data";
import type { Student } from "@/lib/types";

export function StudentDetail({ student }: { student: Student }) {
  const studentSessions = getStudentSessions(student.id);
  const report = getStudentReport(student.id);

  return (
    <main className="app-shell py-8">
      <Link
        className="focus-ring mb-5 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-ink/65 transition hover:bg-white hover:text-ink"
        href="/teacher/dashboard"
      >
        <ArrowLeft size={17} aria-hidden="true" />
        Back to dashboard
      </Link>

      <section className="mb-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
                <Sparkles size={16} aria-hidden="true" />
                {student.status}
              </p>
              <h1 className="text-3xl font-bold md:text-5xl">{student.name}</h1>
              <p className="mt-2 text-ink/60">{student.email}</p>
            </div>
            <div className="rounded-xl bg-paper p-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/55">
                Current level
              </p>
              <p className="mt-1 text-4xl font-bold text-moss">{student.level}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <InfoTile
              icon={<BarChart3 size={18} aria-hidden="true" />}
              label="Progress"
              value={`${student.progressPercent}%`}
            />
            <InfoTile
              icon={<MessageCircle size={18} aria-hidden="true" />}
              label="Sessions"
              value={studentSessions.length.toString()}
            />
            <InfoTile
              icon={<Target size={18} aria-hidden="true" />}
              label="Target words"
              value={student.targetVocabulary.length.toString()}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-ink p-5 text-white shadow-soft">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-paper">
            <Wand2 size={21} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold">Start practice</h2>
          <p className="mt-2 text-sm leading-6 text-white/72">
            Open the student's text chat. Demo Mode uses scripted Krashen
            responses. Teacher-Assisted Mode gives you a prompt to paste into
            Claude, ChatGPT, or Gemini.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <Link
              className="focus-ring inline-flex items-center justify-center rounded-lg bg-white px-4 py-3 font-semibold text-ink transition hover:bg-paper"
              href={`/student/${student.id}/chat`}
            >
              Open student chat
            </Link>
            <Link
              className="focus-ring inline-flex items-center justify-center rounded-lg border border-white/20 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
              href={`/student/${student.id}/report`}
            >
              View weekly report
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-5">
          <Panel title="Learning profile">
            <TagList label="Interests" items={student.interests} />
            <TagList label="Favorite topics" items={student.favoriteTopics} />
          </Panel>
          <Panel title="Needs practice">
            <ul className="space-y-2 text-sm leading-6 text-ink/70">
              {student.repeatedErrors.map((error) => (
                <li key={error} className="rounded-lg bg-paper px-3 py-2">
                  {error}
                </li>
              ))}
            </ul>
          </Panel>
        </aside>

        <div className="space-y-5">
          <Panel title="Recent transcripts">
            <div className="space-y-4">
              {studentSessions.map((session) => (
                <article key={session.id} className="rounded-xl border border-ink/10 p-4">
                  <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-bold">{session.title}</h3>
                    <span className="text-xs font-semibold text-ink/50">
                      {new Date(session.startedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-6 text-ink/65">{session.summary}</p>
                  <div className="space-y-2">
                    {session.transcript.slice(0, 3).map((message) => (
                      <p
                        key={message.id}
                        className="rounded-lg bg-paper px-3 py-2 text-sm leading-6 text-ink/75"
                      >
                        <strong>{message.role === "bot" ? "Bot" : "Student"}:</strong>{" "}
                        {message.content}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Panel>

          {report ? (
            <Panel title="Weekly report preview">
              <div className="flex items-start gap-3 rounded-xl bg-moss/10 p-4">
                <ClipboardList className="mt-1 text-moss" size={21} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">{report.headline}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/65">
                    {report.parentReadySummary}
                  </p>
                </div>
              </div>
            </Panel>
          ) : null}
        </div>
      </section>
    </main>
  );
}

function InfoTile({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-paper p-4">
      <div className="mb-3 text-sky">{icon}</div>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/50">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mb-5 last:mb-0">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full bg-paper px-3 py-1 text-sm text-ink/70">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
