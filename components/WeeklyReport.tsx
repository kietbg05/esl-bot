"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  Clipboard,
  Lightbulb,
  Mail,
  Target,
  Trophy
} from "lucide-react";
import type { ProgressReport, Student } from "@/lib/types";

export function WeeklyReport({
  student,
  report
}: {
  student: Student;
  report: ProgressReport;
}) {
  const [copyLabel, setCopyLabel] = useState("Copy report");
  const firstPracticeArea = report.needsPractice[0].replace(/[.!?]+$/, "").toLowerCase();
  const reportText = useMemo(
    () => `Weekly Report: ${student.name}
Week: ${report.week}
Current level: ${student.level}

${report.headline}

Summary:
${report.parentReadySummary}

Strengths:
${report.strengths.map((item) => `- ${item}`).join("\n")}

Needs practice:
${report.needsPractice.map((item) => `- ${item}`).join("\n")}

New vocabulary:
${report.newVocabulary.join(", ")}

Next recommendation:
${report.nextRecommendation}`,
    [report, student]
  );

  async function copyReport() {
    await navigator.clipboard.writeText(reportText);
    setCopyLabel("Copied");
    window.setTimeout(() => setCopyLabel("Copy report"), 1600);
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

      <section className="mx-auto max-w-4xl rounded-2xl border border-ink/10 bg-white p-6 shadow-soft md:p-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-start">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky/10 px-3 py-1 text-sm font-semibold text-sky">
              <Mail size={16} aria-hidden="true" />
              Parent-ready weekly report
            </p>
            <h1 className="text-3xl font-bold text-ink md:text-5xl">{student.name}</h1>
            <p className="mt-2 text-ink/60">
              {report.week} - Current level {student.level}
            </p>
          </div>
          <button
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 font-semibold text-white transition hover:bg-moss"
            type="button"
            onClick={copyReport}
          >
            <Clipboard size={18} aria-hidden="true" />
            {copyLabel}
          </button>
        </div>

        <div className="mb-6 rounded-xl border border-moss/20 bg-moss/5 p-5">
          <div className="mb-3 flex items-center gap-2 text-moss">
            <CalendarCheck size={20} aria-hidden="true" />
            <h2 className="font-bold text-ink">Tutor use case</h2>
          </div>
          <p className="text-sm leading-6 text-ink/70">
            Use this report to plan the next 10 minutes of your lesson, then
            paste the parent-ready summary into an email if you want to show
            progress between sessions.
          </p>
        </div>

        <div className="mb-6 rounded-xl bg-paper p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-moss">Summary</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">{report.headline}</h2>
          <p className="mt-3 leading-7 text-ink/70">{report.parentReadySummary}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ReportSection
            icon={<Trophy size={20} aria-hidden="true" />}
            title="Strengths"
            items={report.strengths}
          />
          <ReportSection
            icon={<Target size={20} aria-hidden="true" />}
            title="Needs practice"
            items={report.needsPractice}
          />
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-xl border border-ink/10 p-5">
            <h2 className="mb-3 text-lg font-bold">New vocabulary</h2>
            <div className="flex flex-wrap gap-2">
              {report.newVocabulary.map((word) => (
                <span key={word} className="rounded-full bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
                  {word}
                </span>
              ))}
            </div>
          </section>
          <section className="rounded-xl border border-ink/10 p-5">
            <div className="mb-2 flex items-center gap-2 text-coral">
              <Lightbulb size={20} aria-hidden="true" />
              <h2 className="text-lg font-bold text-ink">Next recommendation</h2>
            </div>
            <p className="leading-7 text-ink/70">{report.nextRecommendation}</p>
          </section>
        </div>

        <section className="mt-5 rounded-xl border border-ink/10 p-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
            Email-ready note
          </p>
          <div className="rounded-lg bg-paper p-4 text-sm leading-7 text-ink/72">
            Hi, this week {student.name.split(" ")[0]} practiced English through
            friendly conversations connected to personal interests.{" "}
            {report.parentReadySummary} Next week, we will focus on{" "}
            {firstPracticeArea}.
          </div>
        </section>
      </section>
    </main>
  );
}

function ReportSection({
  icon,
  title,
  items
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
}) {
  return (
    <section className="rounded-xl border border-ink/10 p-5">
      <div className="mb-3 flex items-center gap-2 text-sky">
        {icon}
        <h2 className="text-lg font-bold text-ink">{title}</h2>
      </div>
      <ul className="space-y-3 text-sm leading-6 text-ink/70">
        {items.map((item) => (
          <li key={item} className="rounded-lg bg-paper px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
