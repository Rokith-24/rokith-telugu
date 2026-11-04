import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { collections } from "@/content/vocabulary";
import { actions, useProgress } from "@/lib/progress";
import { PageHeader, ReviewNote } from "@/components/AppShell";
import { WordCard } from "@/components/WordCard";

export const Route = createFileRoute("/vocabulary/$id")({
  loader: ({ params }) => {
    const c = collections.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return { title: c.title, description: c.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
  const c = collections.find((x) => x.id === id);
  const p = useProgress();
  useEffect(() => { if(c) actions.setLast(c.title, `/vocabulary/${c.id}`); }, [c]);
  if (!c) return null;

  return (
    <>
      <Link to="/vocabulary" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Collections
      </Link>
      <PageHeader eyebrow={`${c.words.length} words`} title={c.title}>
        {c.description} <span className="text-xs">Audio is not available yet.</span>
      </PageHeader>
      <div className="grid gap-3 md:grid-cols-2">
        {c.words.map((w) => (
          <WordCard key={w.id} word={w} status={p.words[w.id]} />
        ))}
      </div>
      <ReviewNote />
    </>
  );
}
