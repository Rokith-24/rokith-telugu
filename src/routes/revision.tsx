import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Eye } from "lucide-react";
import { wordById } from "@/content/vocabulary";
import { exerciseById } from "@/content/exercises";
import { grammarExercises } from "@/content/grammar";
import { actions, dueKeys, useProgress } from "@/lib/progress";
import { ExerciseCard } from "@/components/ExerciseCard";
import { PageHeader } from "@/components/AppShell";

export const Route = createFileRoute("/revision")({
  head: () => ({
    meta: [
      { title: "Revision — Telugu Notebook" },
      { name: "description", content: "Review the Telugu words and sentences you've practised." },
      { property: "og:title", content: "Revision — Telugu Notebook" },
      { property: "og:description", content: "Review the Telugu words and sentences you've practised." },
    ],
  }),
  component: Revision,
});

const findExercise = (id: string) => exerciseById(id) ?? grammarExercises.find((e) => e.id === id);

function Revision() {
  const p = useProgress();
  const [queue, setQueue] = useState<string[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const due = dueKeys(p, Date.now());
  const studied = Object.keys(p.review);

  const start = (keys: string[]) => { setQueue([...keys].sort(() => Math.random() - 0.5)); setIdx(0); setScore(0); };
  const answer = (key: string, ok: boolean) => { actions.recordReview(key, ok); if (ok) setScore((s) => s + 1); };

  if (!queue) {
    return (
      <>
        <PageHeader eyebrow="Revision" title="Recall, don't reread">
          Wrong answers come back right away. Right answers return after 1, 3, then 7 days.
        </PageHeader>
        <div className="rounded-3xl bg-butter p-6 sm:p-8">
          <p className="font-display text-5xl font-semibold text-primary">{due.length}</p>
          <p className="mt-1 text-muted-foreground">item{due.length === 1 ? "" : "s"} ready to review · {studied.length} studied in total</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {due.length > 0 && (
              <button onClick={() => start(due)} className="rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Start review</button>
            )}
            {studied.length > 0 && (
              <button onClick={() => start(studied)} className="rounded-xl border border-primary/30 bg-card px-5 py-2.5 font-semibold text-primary">Practise everything studied</button>
            )}
          </div>
          {studied.length === 0 && (
            <p className="mt-4 text-sm">Nothing to review yet. Mark words in <Link to="/vocabulary" className="font-semibold text-accent underline">Vocabulary</Link> or try some <Link to="/sentences" className="font-semibold text-accent underline">Sentences</Link> first.</p>
          )}
        </div>
        <button onClick={() => { if (confirm("Reset all saved progress?")) actions.reset(); }} className="mt-10 text-xs font-medium text-muted-foreground underline hover:text-destructive">
          Reset all progress
        </button>
      </>
    );
  }

  if (idx >= queue.length) {
    return (
      <div className="rounded-3xl bg-sage p-8 text-center">
        <p className="telugu text-2xl text-accent">Baagundi!</p>
        <h1 className="mt-2 text-3xl font-semibold text-primary">{score} of {queue.length} remembered</h1>
        <button onClick={() => setQueue(null)} className="mt-6 rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Back to revision</button>
      </div>
    );
  }

  const key = queue[idx]!;
  const next = () => setIdx((i) => i + 1);
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted-foreground">{idx + 1} / {queue.length}</p>
        <button onClick={() => setQueue(null)} className="text-sm font-medium text-muted-foreground hover:text-primary">End session</button>
      </div>
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent transition-all" style={{ width: `${(idx / queue.length) * 100}%` }} /></div>
      {key.startsWith("w:") ? <WordCard key={key} id={key.slice(2)} onAnswer={(ok) => { answer(key, ok); next(); }} /> : <ExItem key={key} id={key.slice(2)} onAnswer={(ok) => answer(key, ok)} onNext={next} />}
    </>
  );
}

function WordCard({ id, onAnswer }: { id: string; onAnswer: (ok: boolean) => void }) {
  const w = wordById(id);
  const [shown, setShown] = useState(false);
  if (!w) return null;
  return (
    <div className="rounded-3xl border bg-card p-8 text-center shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Say it in Telugu</p>
      <p className="mt-3 font-display text-3xl text-primary">{w.en}</p>
      {shown ? (
        <>
          <p className="telugu mt-6 text-4xl text-accent">{w.te}</p>
          {w.note && <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{w.note}</p>}
          <div className="mt-8 flex justify-center gap-2">
            <button onClick={() => onAnswer(false)} className="rounded-xl border px-5 py-2.5 font-semibold hover:bg-destructive-soft">Need practice</button>
            <button onClick={() => onAnswer(true)} className="rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">I remembered</button>
          </div>
        </>
      ) : (
        <button onClick={() => setShown(true)} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 font-semibold text-primary"><Eye className="h-4 w-4" /> Show answer</button>
      )}
    </div>
  );
}

function ExItem({ id, onAnswer, onNext }: { id: string; onAnswer: (ok: boolean) => void; onNext: () => void }) {
  const ex = findExercise(id);
  const [done, setDone] = useState(false);
  if (!ex) return null;
  return (
    <div>
      <ExerciseCard exercise={ex} record={false} onDone={(ok) => { if (!done) onAnswer(ok); setDone(true); }} />
      {done && (
        <button onClick={onNext} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Next <ArrowRight className="h-4 w-4" /></button>
      )}
    </div>
  );
}
