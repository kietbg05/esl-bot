import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  ClipboardList,
  Gauge,
  MessageSquareText,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { reports, students } from "@/lib/demo-data";
import type { Student } from "@/lib/types";

const demoSteps = [
  {
    title: "Open Maya's profile",
    text: "Show the tutor how the app remembers level, interests, errors, and target vocabulary."
  },
  {
    title: "Run one student chat",
    text: "Type: I want bake cake with my sister. The bot recasts naturally without saying wrong."
  },
  {
    title: "Review the report",
    text: "Open the parent-ready weekly report and show the next lesson recommendation."
  },
  {
    title: "Ask the pilot question",
    text: "Would this help your students practice between lessons without more prep?"
  }
];

export function TeacherDashboard() {
  const readyCount = students.filter((student) => student.status === "Ready for practice").length;
  const averageProgress = Math.round(
    students.reduce((sum, student) => sum + student.progressPercent, 0) / students.length
  );

  return (
    <main className="app-shell py-8">
      <section className="mb-6 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-6 md:p-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
              <Sparkles size={16} aria-hidden="true" />
              Demo-ready MVP for independent ESL tutors
            </p>
            <h1 className="max-w-3xl text-3xl font-bold leading-tight text-ink md:text-5xl">
              Your students practice between lessons. You get the next lesson plan.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">
              Krashen ESL Bot gives students safe text conversations and gives
              tutors clear notes on level, interests, repeated errors, and what
              to teach next. This demo runs without paid AI APIs.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-semibold text-white transition hover:bg-moss"
                href="/teacher/students/maya"
              >
                Start 3-minute demo
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-5 py-3 font-semibold text-ink transition hover:border-moss/40 hover:text-moss"
                href="/student/maya/chat"
              >
                Try student chat
                <PlayCircle size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <aside className="border-t border-ink/10 bg-ink p-6 text-white lg:border-l lg:border-t-0 md:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-paper/70">
              Sales story
            </p>
            <h2 className="text-2xl font-bold">Practice app, not teacher replacement.</h2>
            <div className="mt-5 space-y-3">
              <TrustLine icon={<ShieldCheck size={18} />} text="Tutor stays in control of topics and difficulty." />
              <TrustLine icon={<BadgeCheck size={18} />} text="Designed for practice, not formal grading." />
              <TrustLine icon={<BookOpenCheck size={18} />} text="Krashen-style recasts keep students confident." />
            </div>
          </aside>
        </div>
      </section>

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <MetricCard
          icon={<UsersRound size={20} aria-hidden="true" />}
          label="Demo students"
          value={students.length.toString()}
          detail="Enough variety for a tutor walkthrough"
        />
        <MetricCard
          icon={<Gauge size={20} aria-hidden="true" />}
          label="Average progress"
          value={`${averageProgress}%`}
          detail="Simple signal tutors can understand fast"
        />
        <MetricCard
          icon={<BookOpenCheck size={20} aria-hidden="true" />}
          label="Practice-ready"
          value={readyCount.toString()}
          detail="Finished enough onboarding to personalize chat"
        />
      </section>

      <section className="mb-6 rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-coral">
              <ClipboardList size={17} aria-hidden="true" />
              Demo walkthrough
            </p>
            <h2 className="text-2xl font-bold text-ink">Show the full product value in 3 minutes</h2>
          </div>
          <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/60">
            No API key required
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {demoSteps.map((step, index) => (
            <article key={step.title} className="rounded-xl border border-ink/10 bg-paper p-4">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-bold text-moss">
                {index + 1}
              </div>
              <h3 className="font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/65">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Student stories</h2>
              <p className="text-sm text-ink/60">
                Each card tells a tutor what the app knows and what to do next.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {students.map((student) => (
              <StudentStoryCard key={student.id} student={student} />
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-2 text-moss">
              <MessageSquareText size={20} aria-hidden="true" />
              <h2 className="text-lg font-bold text-ink">What to say out loud</h2>
            </div>
            <p className="text-sm leading-6 text-ink/70">
              "This is not replacing your teaching. It gives students extra
              practice between lessons, then gives you a clean summary so your
              next lesson starts faster."
            </p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-ink p-5 text-white shadow-soft">
            <div className="mb-4 flex items-center gap-2 text-paper">
              <ClipboardList size={18} aria-hidden="true" />
              <h2 className="font-bold">Report preview</h2>
            </div>
            <p className="text-sm font-semibold leading-6">{reports[0].headline}</p>
            <p className="mt-3 text-sm leading-6 text-white/70">{reports[0].parentReadySummary}</p>
            <Link
              className="focus-ring mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:bg-paper"
              href="/student/maya/report"
            >
              Open parent-ready report
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}

function StudentStoryCard({ student }: { student: Student }) {
  const story = getStudentStory(student.id);

  return (
    <article className="rounded-xl border border-ink/10 bg-paper p-4">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-ink">{student.name}</h3>
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-moss">
              {student.level}
            </span>
            <span className="rounded-full bg-sky/10 px-2.5 py-1 text-xs font-semibold text-sky">
              {student.status}
            </span>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-ink/70">{story}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {student.interests.slice(0, 3).map((interest) => (
              <span key={interest} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink/60">
                {interest}
              </span>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
          <Link
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm font-semibold text-white transition hover:bg-moss"
            href={`/teacher/students/${student.id}`}
          >
            Profile
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:border-moss/40 hover:text-moss"
            href={`/student/${student.id}/chat`}
          >
            Chat
          </Link>
        </div>
      </div>
    </article>
  );
}

function getStudentStory(studentId: string) {
  if (studentId === "maya") {
    return "Maya is an A2 learner who opens up when the topic is baking or music. The app uses those topics to practice past tense and introduce words like decorate and although.";
  }

  if (studentId === "leo") {
    return "Leo gives short answers, so the bot keeps questions concrete and uses soccer to help him build longer because-sentences.";
  }

  return "Sofia has strong ideas about art and travel. The tutor can use her report to practice connectors and present perfect without turning the session into a grammar lecture.";
}

function TrustLine({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex gap-3 rounded-xl bg-white/8 p-3 text-sm leading-6 text-white/78">
      <span className="mt-0.5 text-paper">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  detail
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-moss/10 text-moss">
        {icon}
      </div>
      <p className="text-sm font-semibold text-ink/55">{label}</p>
      <p className="mt-1 text-3xl font-bold text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-ink/60">{detail}</p>
    </div>
  );
}
