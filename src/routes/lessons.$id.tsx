import { createFileRoute, notFound } from "@tanstack/react-router";
import { lessonById } from "@/content/curriculum";
import { LessonFlow } from "@/components/LessonFlow";
import { pageHead } from "@/lib/page-head";
export const Route=createFileRoute("/lessons/$id")({loader:({params})=>{const lesson=lessonById(params.id);if(!lesson)throw notFound();return lesson;},head:({loaderData})=>pageHead(loaderData?.title??"Lesson unavailable",loaderData?.objective??"Telugu Foundations lesson."),component:LessonPage});
function LessonPage(){const l=Route.useLoaderData();return <LessonFlow key={l.id} lesson={l}/>;}