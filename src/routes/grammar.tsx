import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpenCheck, ChevronDown } from "lucide-react";
import { grammarTopics } from "@/content/grammar";
import { actions, useProgress } from "@/lib/progress";
import { ExerciseCard } from "@/components/ExerciseCard";
import { PageHeader, ReviewNote } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/grammar")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Grammar & patterns — Telugu Notebook" },
      { name: "description", content: "Short, practical Telugu grammar patterns for beginners." },
      { property: "og:title", content: "Grammar & patterns — Telugu Notebook" },
      { property: "og:description", content: "Short, practical Telugu grammar patterns for beginners." },
    ],
  }),
  component: Grammar,
});

function Grammar() {
  const p = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string, title: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) { actions.seeGrammar(id); actions.setLast(`Grammar: ${title}`, "/grammar"); }
  };

  return (
    <>
      <PageHeader eyebrow="Grammar" title="Patterns, not rules">
        Read them in order — each one builds on the last.
      </PageHeader>
      <div className="space-y-3">
        {grammarTopics.map((t, i) => {
          const isOpen = open === t.id;
          const available = t.lessonPrerequisites.every(id => p.completedLessons.includes(id) || p.currentLesson === id || (!p.currentLesson && id === "1"));
          return (
            <article key={t.id} className={cn("overflow-hidden rounded-2xl border bg-card shadow-soft", isOpen && "border-primary/30")}>
              <Button variant="outline" disabled={!available} onClick={() => toggle(t.id, t.title)} className="flex w-full items-center gap-4 p-5 text-left">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-butter font-display font-semibold text-primary">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-lg font-semibold text-primary">{t.title}</h2>
                  <p className="text-sm text-muted-foreground">{available ? t.summary : `Study ${t.prerequisites.join(", ")} first`}</p>
                </div>
                {p.grammar.includes(t.id) && <BookOpenCheck className="h-4 w-4 shrink-0 text-success" />}
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
              </Button>
              {isOpen && (
                <div className="space-y-5 border-t px-5 pb-6 pt-5">
                  <p className="text-xs text-muted-foreground"><b>Know first:</b> {t.prerequisites.join(", ")}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-sage/60 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground">What it means</p><p className="mt-1 text-sm">{t.meaning}</p></div>
                    <div className="rounded-xl bg-butter/70 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground">When to use it</p><p className="mt-1 text-sm">{t.when}</p></div>
                  </div>
                  <p className="leading-relaxed">{t.explanation}</p>
                  <ul className="space-y-2">
                    {t.examples.map((e) => (
                      <li key={e.te} className="border-l-2 border-accent pl-3">
                        <p className="telugu text-lg text-primary">{e.te}</p>
                        <p className="text-sm text-muted-foreground">{e.en}</p>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Practice</p>
                    <div className="space-y-3">{t.practice.map((e) => <ExerciseCard key={e.id} exercise={e} />)}</div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <ReviewNote />
    </>
  );
}
