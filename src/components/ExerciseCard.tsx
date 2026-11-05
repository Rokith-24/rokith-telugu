import { useState } from "react";
import { Check, Lightbulb, RotateCcw, X } from "lucide-react";
import type { Exercise } from "@/content/exercises";
import { actions, normalize } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Props = { exercise: Exercise; onDone?: (correct: boolean) => void; record?: boolean };

export function ExerciseCard({ exercise: ex, onDone, record = true }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const [hints, setHints] = useState(0);

  const submit = (answer: string) => {
    let ok = false;
    if (ex.kind === "choice" || ex.kind === "fill") ok = answer === ex.answer;
    if (ex.kind === "arrange" || ex.kind === "typed") ok = ex.accepted.some(a => normalize(a) === normalize(answer));
    setResult(ok);
    if (record) actions.recordExercise(ex.id, ok);
    onDone?.(ok);
  };
  const retry = () => { setResult(null); setPicked([]); setText(""); };

  if (ex.kind === "understand") {
    return (
      <div className="rounded-2xl border bg-card p-5 shadow-soft">
        <p className="telugu text-2xl text-primary">{ex.te}</p>
        <p className="mt-1 text-muted-foreground">{ex.en}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ex.breakdown.map((b) => (
            <span key={b.te} className="rounded-lg bg-sage px-3 py-1.5 text-sm">
              <span className="font-semibold text-secondary-foreground">{b.te}</span>
              <span className="text-muted-foreground"> · {b.en}</span>
            </span>
          ))}
        </div>
        <Button variant="secondary" className="mt-4" onClick={() => { if (record) actions.recordExercise(ex.id, true); onDone?.(true); }}>Understood</Button>
      </div>
    );
  }

  const done = result !== null;
  const prompt =
    ex.kind === "fill" ? (
      <p className="telugu text-xl text-primary">
        {ex.before} <span className="inline-block min-w-16 border-b-2 border-accent px-1 text-accent">{done ? ex.answer : "\u00a0"}</span> {ex.after}
        <span className="mt-1 block font-sans text-sm font-normal text-muted-foreground">{ex.en}</span>
      </p>
    ) : ex.kind === "arrange" ? (
      <p className="font-medium">Make: <span className="text-primary">“{ex.en}”</span></p>
    ) : (
      <p className="font-medium">{ex.prompt}</p>
    );

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-soft">
      {prompt}

      {(ex.kind === "choice" || ex.kind === "fill") && (
        <div className="mt-4 flex flex-wrap gap-2">
          {ex.options.map((o) => (
            <Button variant="outline"
              key={o}
              disabled={done}
              onClick={() => { setPicked([o]); submit(o); }}
              className={cn(
                "h-auto max-w-full whitespace-normal rounded-xl border px-4 py-2 text-left text-sm font-semibold transition-colors enabled:hover:border-primary enabled:hover:bg-secondary",
                done && o === ex.answer && "border-success bg-success-soft text-success",
                done && picked[0] === o && o !== ex.answer && "border-destructive bg-destructive-soft text-destructive",
              )}
            >
              {o}
            </Button>
          ))}
        </div>
      )}

      {ex.kind === "arrange" && (
        <>
          <div className="mt-4 flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-dashed bg-muted/50 p-2">
            {picked.length === 0 && <span className="px-2 text-sm text-muted-foreground">Tap words below in order</span>}
            {picked.map((t, i) => (
              <Button variant="outline" key={i} disabled={done} onClick={() => setPicked(picked.filter((_, j) => j !== i))} className="rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">
                {t}
              </Button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {ex.tokens.map((t, i) => {
              const used = picked.filter((p) => p === t).length > ex.tokens.slice(0, i).filter((x) => x === t).length;
              return (
                <Button variant="outline" key={i} disabled={done || used} onClick={() => setPicked([...picked, t])} className="rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold disabled:opacity-30 enabled:hover:bg-secondary">
                  {t}
                </Button>
              );
            })}
          </div>
          {!done && (
            <Button variant="outline" disabled={picked.length !== ex.tokens.length} onClick={() => submit(picked.join(" "))} className="mt-4 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40">
              Check
            </Button>
          )}
        </>
      )}

      {ex.kind === "typed" && (
        <form className="mt-4" onSubmit={(e) => { e.preventDefault(); if (text.trim()) submit(text); }}>
          {ex.hints && hints > 0 && (
            <ul className="mb-3 flex flex-wrap gap-2">
              {ex.hints.slice(0, hints).map((h) => <li key={h} className="rounded-lg bg-butter px-3 py-1 text-sm">{h}</li>)}
            </ul>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={text}
              disabled={done}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type in Roman letters…"
              className="min-w-0 flex-1 rounded-xl border bg-background px-4 py-2.5 outline-none focus:border-primary"
            />
            {!done && (
              <div className="flex gap-2">
                {ex.hints && hints < ex.hints.length && (
                  <Button variant="outline" type="button" onClick={() => setHints(hints + 1)} className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium hover:bg-secondary">
                    <Lightbulb className="h-4 w-4" /> Hint
                  </Button>
                )}
                <Button variant="outline" type="submit" disabled={!text.trim()} className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40">Check</Button>
              </div>
            )}
          </div>
        </form>
      )}

      {done && (
        <div className={cn("mt-4 flex flex-wrap items-start gap-3 rounded-xl p-3 text-sm", result ? "bg-success-soft" : "bg-destructive-soft")}>
          {result ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />}
          <div className="min-w-0 flex-1">
            <p className={cn("font-semibold", result ? "text-success" : "text-destructive")}>{result ? "Correct!" : "Not quite."}</p>
            <p className="mt-0.5">{ex.explanation}</p>
            {!result && (ex.kind === "arrange" || ex.kind === "typed") && (
              <p className="mt-1 text-muted-foreground">Accepted: {ex.accepted.join(" · ")}</p>
            )}
          </div>
          {!result && (
            <Button variant="outline" onClick={retry} className="flex shrink-0 items-center gap-1 rounded-lg bg-card px-3 py-1.5 font-medium hover:bg-muted">
              <RotateCcw className="h-3.5 w-3.5" /> Try again
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
