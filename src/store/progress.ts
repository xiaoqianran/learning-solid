import { LESSONS } from "@/data/lessons";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WrongItem = {
  id: string;
  lessonSlug: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
  wrongChoice: number;
  at: number;
};

export type LabResult = {
  score: number;
  total: number;
  track: string;
  at: number;
};

type ProgressState = {
  visited: string[];
  completed: string[];
  mastered: string[];
  studioDone: string[];
  quizScores: Record<string, number>;
  bookmarks: string[];
  notes: Record<string, string>;
  wrongBook: WrongItem[];
  /** YYYY-MM-DD check-in dates */
  checkIns: string[];
  streak: number;
  /** Best lab pack results by track key */
  labBest: Record<string, LabResult>;
  markVisited: (slug: string) => void;
  markComplete: (slug: string) => void;
  markMastered: (slug: string) => void;
  markStudio: (id: string) => void;
  setQuizScore: (slug: string, score: number) => void;
  toggleBookmark: (slug: string) => void;
  setNote: (slug: string, text: string) => void;
  addWrong: (item: Omit<WrongItem, "at">) => void;
  clearWrong: (id: string) => void;
  clearAllWrong: () => void;
  checkInToday: () => void;
  recordLab: (result: Omit<LabResult, "at">) => void;
  reset: () => void;
};

function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function computeStreak(checkIns: string[]): number {
  if (checkIns.length === 0) return 0;
  const set = new Set(checkIns);
  let streak = 0;
  const cursor = new Date();
  if (!set.has(todayKey())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  for (;;) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const day = String(cursor.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${day}`;
    if (!set.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      visited: [],
      completed: [],
      mastered: [],
      studioDone: [],
      quizScores: {},
      bookmarks: [],
      notes: {},
      wrongBook: [],
      checkIns: [],
      streak: 0,
      labBest: {},
      markVisited: (slug) =>
        set((s) => ({
          visited: s.visited.includes(slug) ? s.visited : [...s.visited, slug],
        })),
      markMastered: (slug) =>
        set((s) => ({
          visited: s.visited.includes(slug) ? s.visited : [...s.visited, slug],
          completed: s.completed.includes(slug) ? s.completed : [...s.completed, slug],
          mastered: s.mastered.includes(slug) ? s.mastered : [...s.mastered, slug],
        })),
      markStudio: (id) =>
        set((s) => ({
          studioDone: s.studioDone.includes(id) ? s.studioDone : [...s.studioDone, id],
        })),
      markComplete: (slug) =>
        set((s) =>
          s.completed.includes(slug)
            ? s
            : { completed: [...s.completed, slug] },
        ),
      setQuizScore: (slug, score) =>
        set((s) => ({
          quizScores: { ...s.quizScores, [slug]: score },
        })),
      toggleBookmark: (slug) =>
        set((s) => ({
          bookmarks: s.bookmarks.includes(slug)
            ? s.bookmarks.filter((b) => b !== slug)
            : [...s.bookmarks, slug],
        })),
      setNote: (slug, text) =>
        set((s) => ({
          notes: { ...s.notes, [slug]: text },
        })),
      addWrong: (item) =>
        set((s) => {
          const filtered = s.wrongBook.filter((w) => w.id !== item.id);
          return {
            wrongBook: [{ ...item, at: Date.now() }, ...filtered].slice(0, 80),
          };
        }),
      clearWrong: (id) =>
        set((s) => ({
          wrongBook: s.wrongBook.filter((w) => w.id !== id),
        })),
      clearAllWrong: () => set({ wrongBook: [] }),
      checkInToday: () => {
        const key = todayKey();
        const { checkIns } = get();
        if (checkIns.includes(key)) {
          set({ streak: computeStreak(checkIns) });
          return;
        }
        const next = [...checkIns, key];
        set({ checkIns: next, streak: computeStreak(next) });
        void yesterdayKey;
      },
      recordLab: (result) =>
        set((s) => {
          const key = `${result.track}:${result.total}`;
          const prev = s.labBest[key];
          const ratio = result.total ? result.score / result.total : 0;
          const prevRatio =
            prev && prev.total ? prev.score / prev.total : -1;
          if (prev && ratio < prevRatio) return s;
          if (prev && ratio === prevRatio && result.score <= prev.score)
            return s;
          return {
            labBest: {
              ...s.labBest,
              [key]: { ...result, at: Date.now() },
            },
          };
        }),
      reset: () =>
        set({
          visited: [],
          completed: [],
          mastered: [],
          studioDone: [],
          quizScores: {},
          bookmarks: [],
          notes: {},
          wrongBook: [],
          checkIns: [],
          streak: 0,
          labBest: {},
        }),
    }),
    {
      name: "solid-learn-progress-v3",
      version: 3,
      migrate: (persisted, fromVersion) => {
        const p = (persisted ?? {}) as Partial<ProgressState>;
        return {
          completed: p.completed ?? [],
          quizScores: p.quizScores ?? {},
          bookmarks: p.bookmarks ?? [],
          notes: p.notes ?? {},
          wrongBook: p.wrongBook ?? [],
          checkIns: p.checkIns ?? [],
          streak: p.streak ?? 0,
          labBest: p.labBest ?? {},
        };
      },
    },
  ),
);

export { todayKey, computeStreak };


export function isCertificateReady(mastered: string[], completed?: string[]) {
  if (mastered.length > 0 && LESSONS.every((l) => mastered.includes(l.slug))) {
    return true;
  }
  if (completed) return LESSONS.every((l) => completed.includes(l.slug));
  return false;
}
