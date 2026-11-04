import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { type Lesson } from "@/content/curriculum";
import { wordById } from "@/content/vocabulary";
import { exerciseById } from "@/content/exercises";
import { grammarTopics } from "@/content/grammar";
import { actions, lessonAvailable, lessonReady, useProgress } from "@/lib/progress";
import { WordCard } from "./WordCard";
import { ExerciseCard } from "./ExerciseCard";
import { Button } from "./ui/button";
import { PageHeader, ReviewNote } from "./AppShell";

export function LessonFlow({lesson: l}: {lesson: Lesson}) {
  const p = useProgress();
  useEffect(()=>{actions.startLesson(l.id);},[l.id]);
  if (!lessonAvailable(p,l)) return <><PageHeader title="Not available yet">Complete the previous lesson and chapter checkpoint first.</PageHeader><Button asChild><Link to="/roadmap">Learning Roadmap</Link></Button></>;
  const complete = p.completedLessons.includes(l.id);
  return <>
    <Link to="/roadmap" className="text-sm text-accent">Learning Roadmap</Link>
    <div className="mt-6"><PageHeader eyebrow={`Level 1 · Chapter ${l.chapterId} · Lesson ${l.id}`} title={l.title}>{l.objective}</PageHeader></div>
    {l.wordIds.length > 0 && <section className="mb-10"><h2 className="mb-4 text-2xl text-primary">Your new words</h2><p className="mb-4 text-sm text-muted-foreground">Long vowels: aa, ee, oo. Syllable guides are approximate; Telugu sounds do not map exactly to English. Recordings are not yet available.</p><div className="grid gap-3 lg:grid-cols-2">{l.wordIds.map(id=>{const w=wordById(id);return w ? <WordCard key={id} word={w} status={p.words[id]}/> : null;})}</div></section>}
    {l.grammarIds.map(id=>{const g=grammarTopics.find(g=>g.id===id);if(!g)return null;return <section key={id} className="mb-10 border-y py-6"><h2 className="text-2xl text-primary">{g.title}</h2><p className="mt-3 leading-relaxed">{g.explanation}</p><Button variant="secondary" className="mt-4" onClick={()=>actions.seeGrammar(id)}>{p.grammar.includes(id)?<Check/>:null} Pattern explored</Button></section>;})}
    <section className="mb-10"><h2 className="mb-4 text-2xl text-primary">Examples and practice</h2><div className="space-y-4">{l.exerciseIds.map(id=>{const ex=exerciseById(id);if(!ex)return null;return <div key={id}><p className="mb-2 text-xs text-muted-foreground">{ex.stage === "independent" ? "Independent recall" : ex.stage === "understand" ? "Complete example" : "Guided practice"} {p.exercises[id]?.correct ? "· Completed" : ""}</p><ExerciseCard exercise={ex}/></div>;})}</div></section>
    <section className="border-t pt-6"><h2 className="text-2xl text-primary">Lesson summary</h2><p className="mt-2">{l.objective} Your words and patterns are scheduled for revision.</p><Button variant="secondary" className="mt-4" onClick={()=>actions.finishActivities(l.id)}>{p.activities.includes(l.id)&&<Check/>} I have studied the lesson</Button><div className="mt-4"><Button disabled={!lessonReady(p,l) || complete} onClick={()=>actions.completeLesson(l.id)}>{complete ? "Lesson completed" : "Complete lesson"}<Check/></Button></div>{!lessonReady(p,l)&&!complete&&<p className="mt-2 text-sm text-muted-foreground">Mark each word, explore the pattern and finish every practice activity correctly.</p>}<Button asChild variant="link" className="mt-4"><Link to="/roadmap">Back to roadmap <ArrowRight/></Link></Button></section><ReviewNote/>
  </>;
}