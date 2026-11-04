import { createFileRoute, Link } from "@tanstack/react-router";
import { finalAssessmentIds } from "@/content/curriculum";
import { exerciseById } from "@/content/exercises";
import { actions, finalReady, useProgress } from "@/lib/progress";
import { PageHeader, ReviewNote } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { ExerciseCard } from "@/components/ExerciseCard";
import { pageHead } from "@/lib/page-head";
export const Route=createFileRoute("/assessment")({head:()=>pageHead("Level 1 final assessment","Apply Telugu vocabulary, questions and polite sentence patterns in nine situations."),component:Assessment});
function Assessment(){const p=useProgress(),available=p.completedChapters.length===6;return <><PageHeader eyebrow="Telugu Foundations · Level 1" title={p.levelComplete?"Foundations completed":"Final assessment"}>{available?"Nine practical situations: vocabulary recall, questions, sentence construction and respectful requests. All answers must be correct. Listening is excluded because reviewed recordings are not available.":"Complete all six chapter checkpoints first."}</PageHeader>{available&&<><div className="space-y-4">{finalAssessmentIds.map(id=>{const ex=exerciseById(id);return ex?<ExerciseCard key={id} exercise={ex}/>:null;})}</div><Button disabled={!finalReady(p)||p.levelComplete} className="mt-6" onClick={()=>actions.completeLevel()}>{p.levelComplete?"Level 1 passed":"Finish Level 1"}</Button></>}<Button asChild variant="link" className="mt-6"><Link to="/roadmap">Learning Roadmap</Link></Button><ReviewNote/></>;}