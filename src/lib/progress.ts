import { useSyncExternalStore } from "react";
import { chapters, lessons, finalAssessmentIds, type Lesson } from "@/content/curriculum";

export type ReviewEntry = { box: number; due: number };
export type Progress = {
  words: Record<string, "learned" | "practice">;
  exercises: Record<string, { correct: boolean; at: number }>;
  review: Record<string, ReviewEntry>; // keys: "w:<id>" or "e:<id>"
  grammar: string[];
  activities: string[];
  completedLessons: string[];
  completedChapters: string[];
  currentLesson?: string;
  levelComplete?: boolean;
  last?: { label: string; to: string };
};

const KEY = "telugu-progress-v1";
const DAY = 86_400_000;
export const INTERVALS = [0, DAY, 3 * DAY, 7 * DAY];

const empty: Progress = { words: {}, exercises: {}, review: {}, grammar: [], activities: [], completedLessons: [], completedChapters: [] };

export const lessonAvailable = (p: Progress, lesson: Lesson) => !lesson.prerequisiteId || (p.completedLessons.includes(lesson.prerequisiteId) && (lesson.id === "1" || Number(lesson.id) % 2 === 0 || p.completedChapters.includes(String(Number(lesson.chapterId) - 1))));
export const introducedWords = (p: Progress) => new Set(lessons.filter(l => p.completedLessons.includes(l.id) || l.id === p.currentLesson || (!p.currentLesson && l.id === "1")).flatMap(l => l.wordIds));
export const lessonReady = (p: Progress, l: Lesson) => lessonAvailable(p,l) && p.activities.includes(l.id) && l.wordIds.every(id => Boolean(p.words[id])) && l.grammarIds.every(id => p.grammar.includes(id)) && l.exerciseIds.every(id => p.exercises[id]?.correct);
export const checkpointReady = (p: Progress, id: string) => { const c = chapters.find(c => c.id === id); return Boolean(c && c.lessonIds.every(l => p.completedLessons.includes(l)) && c.checkpointIds.every(e => p.exercises[e]?.correct)); };
export const finalReady = (p: Progress) => p.completedChapters.length === 6 && finalAssessmentIds.every(id => p.exercises[id]?.correct);

export function confidenceSchedule(prev: ReviewEntry | undefined, confidence: "practice" | "difficult" | "confident", now: number): ReviewEntry {
  if (confidence === "practice") return {box: 0, due: now};
  if (confidence === "difficult") return {box: 1, due: now + DAY};
  const box = prev && prev.box >= 2 ? 3 : 2;
  return {box, due: now + (box === 3 ? 7 * DAY : 3 * DAY)};
}

/** Lightweight schedule: correct moves up a box (0d,1d,3d,7d), wrong resets to due now. */
export function schedule(prev: ReviewEntry | undefined, correct: boolean, now: number): ReviewEntry {
  if (!correct) return { box: 0, due: now };
  const box = Math.min((prev?.box ?? 0) + 1, INTERVALS.length - 1);
  return { box, due: now + (INTERVALS[box] ?? 0) };
}

export const dueKeys = (p: Progress, now: number) =>
  Object.entries(p.review).filter(([, r]) => r.due <= now).map(([k]) => k);

let state: Progress = empty;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...empty, ...JSON.parse(raw) };
  } catch {}
}

function set(fn: (p: Progress) => Progress) {
  load();
  state = fn(state);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach((l) => l());
}

export function useProgress() {
  return useSyncExternalStore(
    (cb) => (listeners.add(cb), () => listeners.delete(cb)),
    () => (load(), state),
    () => empty,
  );
}

export const actions = {
  startLesson(id: string) { const l = lessons.find(l=>l.id===id); if (!l) return; set(p=>lessonAvailable(p,l) ? {...p,currentLesson:id} : p); },
  finishActivities(id: string) { set(p=>({...p,activities:[...new Set([...p.activities,id])]})); },
  completeLesson(id: string) { const l = lessons.find(l=>l.id===id); if (!l) return; set(p=>lessonReady(p,l) ? {...p,completedLessons:[...new Set([...p.completedLessons,id])]} : p); },
  completeChapter(id: string) { set(p=>checkpointReady(p,id) ? {...p,completedChapters:[...new Set([...p.completedChapters,id])]} : p); },
  completeLevel() { set(p=>finalReady(p) ? {...p,levelComplete:true} : p); },
  recall(key: string, confidence: "practice" | "difficult" | "confident") { set(p=>({...p,review:{...p.review,[key]:confidenceSchedule(p.review[key],confidence,Date.now())},words:key.startsWith("w:") ? {...p.words,[key.slice(2)]:confidence === "practice" ? "practice" : "learned"} : p.words})); },
  markWord(id: string, status: "learned" | "practice") {
    set((p) => ({
      ...p,
      words: { ...p.words, [id]: status },
      review: { ...p.review, [`w:${id}`]: schedule(p.review[`w:${id}`], status === "learned", Date.now()) },
    }));
  },
  recordExercise(id: string, correct: boolean) {
    set((p) => ({
      ...p,
      exercises: { ...p.exercises, [id]: { correct, at: Date.now() } },
      review: { ...p.review, [`e:${id}`]: schedule(p.review[`e:${id}`], correct, Date.now()) },
    }));
  },
  recordReview(key: string, correct: boolean) {
    set((p) => {
      const next = { ...p, review: { ...p.review, [key]: schedule(p.review[key], correct, Date.now()) } };
      if (key.startsWith("w:")) next.words = { ...p.words, [key.slice(2)]: correct ? "learned" : "practice" };
      return next;
    });
  },
  seeGrammar(id: string) {
    set((p) => (p.grammar.includes(id) ? p : { ...p, grammar: [...p.grammar, id] }));
  },
  setLast(label: string, to: string) {
    set((p) => (p.last?.to === to ? p : { ...p, last: { label, to } }));
  },
  reset() {
    set(() => empty);
  },
};

export function normalize(s: string) {
  return s.toLowerCase().replace(/[.,!?'"“”]/g, "").replace(/\s+/g, " ").trim();
}
