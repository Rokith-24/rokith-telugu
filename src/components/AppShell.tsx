import { Link } from "@tanstack/react-router";
import { BookOpen, Home, MessageSquareText, RotateCcw, Shapes, Map } from "lucide-react";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/roadmap", label: "Learning Roadmap", icon: Map },
  { to: "/vocabulary", label: "Vocabulary", icon: BookOpen },
  { to: "/sentences", label: "Sentence Practice", icon: MessageSquareText },
  { to: "/grammar", label: "Grammar", icon: Shapes },
  { to: "/revision", label: "Revision", icon: RotateCcw },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-8 border-r bg-card/60 px-5 py-8 md:flex">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-lg text-primary-foreground">T</span>
          <span className="font-display text-lg font-semibold text-primary">Telugu Notebook</span>
        </Link>
        <nav className="flex flex-col gap-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto text-xs leading-relaxed text-muted-foreground">
          Spoken Telugu, written in Roman letters. Progress saves in this browser.
        </p>
      </aside>

      <header className="sticky top-0 z-20 flex items-center gap-2.5 border-b bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-display text-primary-foreground">T</span>
        <span className="font-display font-semibold text-primary">Telugu Notebook</span>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-8 md:pb-16 md:pt-10">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-6 border-t bg-card/95 backdrop-blur md:hidden">
        {nav.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="flex min-w-0 flex-col items-center gap-1 px-1 py-2.5 text-center text-[10px] font-medium text-muted-foreground data-[status=active]:text-primary"
          >
            <Icon className="h-5 w-5" />
            {label === "Learning Roadmap" ? "Roadmap" : label === "Sentence Practice" ? "Practice" : label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>}
      <h1 className="text-3xl font-semibold text-primary sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-muted-foreground">{children}</div>}
    </div>
  );
}

export const toneClass = {
  sage: "bg-sage",
  butter: "bg-butter",
  clay: "bg-clay-soft",
  primary: "bg-primary text-primary-foreground",
} as const;

export function ReviewNote() {
  return (
    <p className="mt-10 rounded-xl border border-dashed bg-butter/40 px-4 py-3 text-xs text-muted-foreground">
      Draft content: these Telugu examples were written carefully but have not yet been checked by a fluent speaker.
    </p>
  );
}
