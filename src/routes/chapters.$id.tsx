import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { chapters } from "@/content/curriculum";
import { exerciseById } from "@/content/exercises";
import { actions, checkpointReady, useProgress } from "@/lib/progress";
import { PageHeader, ReviewNote } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { ExerciseCard } from "@/components/ExerciseCard";
import { pageHead } from "@/lib/page-head";
export const Route=createFileRoute("/chapters/$id")({loader:({params})=>{const c=chapters.find(c=>c.id===params.id);if(!c)throw notFound();return c;},head:({loaderData})=>pageHead(`Chapter ${loaderData?.id??""} checkpoint`,loaderData?.title??"Chapter unavailable."),component:Checkpoint});
function Checkpoint(){const c=Route.useLoaderData(),p=useProgress(),available=c.lessonIds.every(id=>p.completedLessons.includes(id));return <><PageHeader eyebrow={`Chapter ${c.id}`} title={c.title}>{available?"Recall what you learned without hints.":"Complete both lessons before this checkpoint."}</PageHeader>{available&&<><div className="space-y-4">{c.checkpointIds.map(id=>{const ex=exerciseById(id);return ex?<ExerciseCard key={id} exercise={ex}/>:null;})}</div><Button className="mt-6" disabled={!checkpointReady(p,c.id)||p.completedChapters.includes(c.id)} onClick={()=>actions.completeChapter(c.id)}>{p.completedChapters.includes(c.id)?"Chapter completed":"Complete chapter"}</Button></>}<Button asChild variant="link" className="mt-6"><Link to="/roadmap">Back to roadmap</Link></Button><ReviewNote/></>;}