import { useState } from "react";
import { Check, Eye, EyeOff, Lightbulb, Quote, RotateCcw } from "lucide-react";
import type { Word } from "@/content/vocabulary";
import { actions } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Status = "learned" | "practice" | undefined;

export function WordCard({ word, status }: { word: Word; status: Status }) {
  const [hidden, setHidden] = useState(false);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift",
        status === "learned" && "border-success/40",
        status === "practice" && "border-accent/50",
      )}
    >
      {/* status strip */}
      <div
        className={cn(
          "h-1 w-full",
          status === "learned" ? "bg-success/60" : status === "practice" ? "bg-accent/60" : "bg-transparent",
        )}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="telugu text-2xl leading-snug text-primary">{word.te}</p>
            {hidden ? (
              <Button variant="outline"
                onClick={() => setHidden(false)}
                className="mt-1 inline-flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-sm font-semibold text-secondary-foreground"
              >
                <Eye className="h-3.5 w-3.5" /> Reveal meaning
              </Button>
            ) : (
              <p className="mt-0.5 font-medium">{word.en}</p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {status && (
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  status === "learned" ? "bg-success-soft text-success" : "bg-clay-soft text-accent",
                )}
              >
                {status === "learned" ? "Learned" : "Practice"}
              </span>
            )}
            <Button variant="outline"
              onClick={() => setHidden((h) => !h)}
              title={hidden ? "Show meaning" : "Hide meaning to test yourself"}
              className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-primary"
            >
              {hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">Pronunciation · <span className="font-semibold text-primary">{word.pronunciation}</span></p>
        <p className="mt-1 text-[11px] text-muted-foreground">Approximate syllables, not exact English sounds.</p>
        <p className="mt-1 text-[11px] text-muted-foreground">Recording not yet available · Needs speaker review</p>
        {word.note && (
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{word.note}</span>
          </p>
        )}

        {word.example && (
          <div className="mt-3 flex gap-2.5 rounded-xl bg-sage/60 px-3.5 py-2.5">
            <Quote className="mt-0.5 h-4 w-4 shrink-0 text-primary/50" />
            <div className="text-sm">
              <p className="telugu font-semibold text-secondary-foreground">{word.example.te}</p>
              <p className="text-muted-foreground">{word.example.en}</p>
            </div>
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-4">
          <Button variant="outline"
            onClick={() => actions.markWord(word.id, "learned")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
              status === "learned" ? "border-success bg-success-soft text-success" : "hover:bg-secondary",
            )}
          >
            <Check className="h-3.5 w-3.5" /> Learned
          </Button>
          <Button variant="outline"
            onClick={() => actions.markWord(word.id, "practice")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
              status === "practice" ? "border-accent bg-clay-soft text-accent" : "hover:bg-secondary",
            )}
          >
            <RotateCcw className="h-3.5 w-3.5" /> Needs practice
          </Button>
        </div>
      </div>
    </article>
  );
}
