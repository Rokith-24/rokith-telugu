import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, Check, RotateCcw } from "lucide-react";
import { collections } from "@/content/vocabulary";
import { actions, useProgress } from "@/lib/progress";
import { PageHeader, ReviewNote } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vocabulary/$id")({
  loader: ({ params }) => {
    const c = collections.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return { title: c.title, description: c.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Collection"} — Telugu Notebook` },
      { name: "description", content: loaderData?.description ?? "Telugu vocabulary" },
      { property: "og:title", content: `${loaderData?.title ?? "Collection"} — Telugu Notebook` },
      { property: "og:description", content: loaderData?.description ?? "Telugu vocabulary" },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const { id } = Route.useParams();
  const c = collections.find((x) => x.id === id)!;
  const p = useProgress();
  useEffect(() => actions.setLast(c.title, `/vocabulary/${c.id}`), [c]);

  return (
    <>
      <Link to="/vocabulary" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Collections
      </Link>
      <PageHeader eyebrow={`${c.words.length} words`} title={c.title}>
        {c.description} <span className="text-xs">Audio is not available yet.</span>
      </PageHeader>
      <div className="grid gap-3 md:grid-cols-2">
        {c.words.map((w) => {
          const s = p.words[w.id];
          return (
            <article key={w.id} className={cn("flex flex-col rounded-2xl border bg-card p-5 shadow-soft", s === "learned" && "border-success/40", s === "practice" && "border-accent/50")}>
              <p className="telugu text-2xl text-primary">{w.te}</p>
              <p className="mt-0.5 font-medium">{w.en}</p>
              {w.note && <p className="mt-2 text-sm text-muted-foreground">{w.note}</p>}
              {w.example && (
                <div className="mt-3 rounded-xl bg-sage/60 px-3 py-2 text-sm">
                  <p className="font-semibold text-secondary-foreground">{w.example.te}</p>
                  <p className="text-muted-foreground">{w.example.en}</p>
                </div>
              )}
              <div className="mt-4 flex gap-2 pt-1">
                <button onClick={() => actions.markWord(w.id, "learned")} className={cn("flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold", s === "learned" ? "border-success bg-success-soft text-success" : "hover:bg-secondary")}>
                  <Check className="h-3.5 w-3.5" /> Learned
                </button>
                <button onClick={() => actions.markWord(w.id, "practice")} className={cn("flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold", s === "practice" ? "border-accent bg-clay-soft text-accent" : "hover:bg-secondary")}>
                  <RotateCcw className="h-3.5 w-3.5" /> Needs practice
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <ReviewNote />
    </>
  );
}
