import { useSyncExternalStore } from "react";

export type ReviewEntry = { box: number; due: number };
export type Progress = {
  words: Record<string, "learned" | "practice">;
  exercises: Record<string, { correct: boolean; at: number }>;
  review: Record<string, ReviewEntry>; // keys: "w:<id>" or "e:<id>"
  grammar: string[];
  last?: { label: string; to: string };
};

const KEY = "telugu-progress-v1";
const DAY = 86_400_000;
export const INTERVALS = [0, DAY, 3 * DAY, 7 * DAY];

const empty: Progress = { words: {}, exercises: {}, review: {}, grammar: [] };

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
  localStorage.setItem(KEY, JSON.stringify(state));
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
