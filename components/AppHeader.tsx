import Link from "next/link";
import { BookOpenText, ClipboardList, LayoutDashboard, MessageSquareText } from "lucide-react";

export function AppHeader() {
  return (
    <header className="border-b border-ink/10 bg-paper/80 backdrop-blur">
      <div className="app-shell flex min-h-16 items-center justify-between gap-4 py-3">
        <Link className="flex items-center gap-3" href="/teacher/dashboard">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-moss text-white">
            <BookOpenText size={21} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-moss">
              Krashen ESL Bot
            </span>
            <span className="block text-xs text-ink/60">Text-first tutor MVP</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-medium">
          <Link
            className="focus-ring inline-flex items-center gap-2 rounded-lg px-3 py-2 text-ink/70 transition hover:bg-white hover:text-ink"
            href="/teacher/dashboard"
          >
            <LayoutDashboard size={17} aria-hidden="true" />
            Dashboard
          </Link>
          <Link
            className="focus-ring inline-flex items-center gap-2 rounded-lg px-3 py-2 text-ink/70 transition hover:bg-white hover:text-ink"
            href="/pilot"
          >
            <ClipboardList size={17} aria-hidden="true" />
            Pilot
          </Link>
          <Link
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-white transition hover:bg-moss"
            href="/student/maya/chat"
          >
            <MessageSquareText size={17} aria-hidden="true" />
            Demo chat
          </Link>
        </nav>
      </div>
    </header>
  );
}
