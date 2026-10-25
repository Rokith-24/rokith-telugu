import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { sentenceSets, scenarios } from "@/content/exercises";
import { actions, useProgress } from "@/lib/progress";
import { ExerciseCard } from "@/components/ExerciseCard";
import { PageHeader, ReviewNote } from "@/components/AppShell";

export const Route = createFileRoute("/sentences")({
  head: () => ({
    meta: [
      { title: "Sentence practice — Telugu Notebook" },
      { name: "description", content: "Build spoken Telugu sentences with instant feedback." },
      { property: "og:title", content: "Sentence practice — Telugu Notebook" },
      { property: "og:description", content: "Build spoken Telugu sentences with instant feedback." },
    ],
  }),
  component: Sentences,
});

function Sentences() {
  const p = useProgress();
  useEffect(() => actions.setLast("Sentence practice", "/sentences"), []);
  return (
    <>
      <PageHeader eyebrow="Sentences" title="Put words together">
        Work from reading to building. Answers ignore capitals and punctuation.
      </PageHeader>
      <div className="space-y-12">
        {[...sentenceSets, ...scenarios].map((set, i) => {
          const done = set.exercises.filter((e) => p.exercises[e.id]?.correct).length;
          const gradable = set.exercises.filter((e) => e.kind !== "understand").length;
          return (
            <section key={set.id}>
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{i < sentenceSets.length ? `Step ${i + 1}` : "Scenario"}</p>
                  <h2 className="text-xl font-semibold text-primary">{set.title}</h2>
                  <p className="text-sm text-muted-foreground">{set.description}</p>
                </div>
                {gradable > 0 && <span className="shrink-0 text-xs font-semibold text-muted-foreground">{done}/{gradable}</span>}
              </div>
              <div className="space-y-3">
                {set.exercises.map((e) => <ExerciseCard key={e.id} exercise={e} />)}
              </div>
            </section>
          );
        })}
      </div>
      <ReviewNote />
    </>
  );
}
