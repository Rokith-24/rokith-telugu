import { createFileRoute, Link } from "@tanstack/react-router";
import { collections } from "@/content/vocabulary";
import { useProgress } from "@/lib/progress";
import { CollectionIcon } from "@/components/CollectionIcon";
import { PageHeader, toneClass } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vocabulary/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Vocabulary — Telugu Notebook" },
      { name: "description", content: "Beginner Telugu vocabulary collections in Roman letters." },
      { property: "og:title", content: "Vocabulary — Telugu Notebook" },
      { property: "og:description", content: "Beginner Telugu vocabulary collections in Roman letters." },
    ],
  }),
  component: Vocab,
});

function Vocab() {
  const p = useProgress();
  return (
    <>
      <PageHeader eyebrow="Vocabulary" title="Word collections">
        Long vowels are written double — <b>aa</b>, <b>ee</b>, <b>oo</b> — so <i>Paalu</i> (milk) sounds “paa-lu”.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        {collections.filter(c=>c.id !== "market").map((c) => {
          const n = c.words.filter((w) => p.words[w.id] === "learned").length;
          return (
            <Link key={c.id} to="/vocabulary/$id" params={{ id: c.id }} className={cn("rounded-3xl p-6 transition-shadow hover:shadow-lift", toneClass[c.tone])}>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-card/70">
                  <CollectionIcon icon={c.icon} className="h-6 w-6 text-primary" />
                </span>
                <span className="rounded-full bg-card/70 px-3 py-1 text-xs font-semibold text-primary">{n}/{c.words.length} learned</span>
              </div>
              <h2 className="mt-5 text-xl font-semibold text-primary">{c.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
