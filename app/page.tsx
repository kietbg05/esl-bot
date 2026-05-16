import Link from "next/link";
import { ArrowRight, BarChart3, ClipboardList, MessageCircle, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export default function HomePage() {
  return (
    <>
      <AppHeader />
      <main className="app-shell py-10 md:py-16">
        <section className="grid items-center gap-8 md:grid-cols-[1.02fr_0.98fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-moss/20 bg-white px-3 py-1 text-sm font-semibold text-moss">
              <Sparkles size={16} aria-hidden="true" />
              Built for independent ESL tutors
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-ink md:text-6xl">
              More student practice, less lesson prep, clearer progress.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">
              Krashen ESL Bot is a text-first demo app where students practice
              safe 1-on-1 English conversations and tutors see simple reports
              about level, vocabulary, and next steps.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-semibold text-white shadow-soft transition hover:bg-moss"
                href="/teacher/dashboard"
              >
                Open teacher dashboard
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-5 py-3 font-semibold text-ink transition hover:border-moss/30 hover:text-moss"
                href="/student/maya/chat"
              >
                Try student chat
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-soft">
            <div className="rounded-xl bg-paper p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-moss">Maya Johnson</p>
                  <p className="text-xs text-ink/60">A2.3 - Ready for practice</p>
                </div>
                <span className="rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss">
                  Demo Mode
                </span>
              </div>
              <div className="space-y-3">
                <FeatureLine
                  icon={<MessageCircle size={19} aria-hidden="true" />}
                  title="3 onboarding conversations"
                  text="Passions, favorites, and daily life."
                />
                <FeatureLine
                  icon={<ClipboardList size={19} aria-hidden="true" />}
                  title="Krashen-style recasts"
                  text="The bot models correct English without direct correction."
                />
                <FeatureLine
                  icon={<BarChart3 size={19} aria-hidden="true" />}
                  title="Tutor-ready reports"
                  text="Simple weekly summaries for next lesson planning."
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function FeatureLine({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3 rounded-lg bg-white p-4">
      <span className="mt-1 text-sky">{icon}</span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        <span className="block text-sm leading-6 text-ink/65">{text}</span>
      </span>
    </div>
  );
}
