import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquareText, RotateCcw, Shapes } from "lucide-react";
import { collections, allWords } from "@/content/vocabulary";
import { allExercises, gradable } from "@/content/exercises";
import { grammarTopics, grammarExercises } from "@/content/grammar";
import { dueKeys, useProgress } from "@/lib/progress";
import { CollectionIcon } from "@/components/CollectionIcon";
import { toneClass } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home — Telugu Notebook" },
      { name: "description", content: "Your personal dashboard for learning spoken Telugu." },
      { property: "og:title", content: "Telugu Notebook" },
      { property: "og:description", content: "Your personal dashboard for learning spoken Telugu." },
    ],
  }),
  component: Index,
});

function Index() {
  const p = useProgress();
  const learned = Object.values(p.words).filter((s) => s === "learned").length;
  const totalEx = allExercises.filter(gradable).length + grammarExercises.length;
  const doneEx = Object.values(p.exercises).filter((e) => e.correct).length;
  const due = dueKeys(p, Date.now()).length;
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Shubhodayam" : "Namaskaaram";

  return (
    <div className="space-y-10">
      <section>
        <p className="telugu text-lg text-accent" suppressHydrationWarning>{greet}!</p>
        <h1 className="mt-1 text-3xl font-semibold text-primary sm:text-4xl">A few words a day goes a long way.</h1>
      </section>

      <Link
        to={(p.last?.to ?? "/vocabulary/$id") as "/"}
        params={p.last ? undefined : ({ id: "essentials" } as never)}
        className="group relative block overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-lift sm:p-8"
      >
        <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent/30" />
        <div className="absolute -bottom-16 right-20 h-32 w-32 rounded-full bg-sage/15" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.14em] opacity-70">Continue learning</p>
        <p className="relative mt-2 font-display text-2xl sm:text-3xl">{p.last?.label ?? "Start with Everyday Essentials"}</p>
        <span className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
          {p.last ? "Pick up where you left off" : "Begin"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>

      <section className="grid grid-cols-3 gap-3">
        <Stat value={`${learned}/${allWords.length}`} label="Words learned" />
        <Stat value={`${doneEx}/${totalEx}`} label="Exercises correct" />
        <Stat value={`${p.grammar.length}/${grammarTopics.length}`} label="Grammar read" />
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-primary">Vocabulary</h2>
          <Link to="/vocabulary" className="text-sm font-semibold text-accent">All collections</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link key={c.id} to="/vocabulary/$id" params={{ id: c.id }} className={cn("group rounded-2xl p-5 transition-shadow hover:shadow-lift", toneClass[c.tone])}>
              <CollectionIcon icon={c.icon} className="h-6 w-6 text-primary" />
              <p className="mt-4 font-display text-lg font-semibold text-primary">{c.title}</p>
              <p className="text-sm text-muted-foreground">{c.words.length} words</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <Entry to="/sentences" icon={<MessageSquareText className="h-5 w-5" />} title="Sentence practice" text="Fill gaps, arrange words and build your own sentences." />
        <Entry to="/grammar" icon={<Shapes className="h-5 w-5" />} title="Grammar & patterns" text="Five short, practical patterns for everyday speech." />
        <Entry to="/revision" icon={<RotateCcw className="h-5 w-5" />} title="Revision" text={due ? `${due} item${due > 1 ? "s" : ""} ready to review.` : "Nothing due right now."} highlight={due > 0} />
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-soft">
      <p className="font-display text-2xl font-semibold text-primary">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function Entry({ to, icon, title, text, highlight }: { to: "/sentences" | "/grammar" | "/revision"; icon: React.ReactNode; title: string; text: string; highlight?: boolean }) {
  return (
    <Link to={to} className={cn("rounded-2xl border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift", highlight && "border-accent")}>
      <span className={cn("grid h-10 w-10 place-items-center rounded-xl", highlight ? "bg-accent text-accent-foreground" : "bg-secondary text-primary")}>{icon}</span>
      <p className="mt-4 font-display text-lg font-semibold text-primary">{title}</p>
      <p className="text-sm text-muted-foreground">{text}</p>
    </Link>
  );
}
