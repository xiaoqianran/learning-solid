import { getAllQuizQuestions, type QuizQuestion } from "@/data/lessons";
import { todayKey } from "@/store/progress";

export type DailyQuiz = QuizQuestion & {
  lessonSlug: string;
  lessonTitle: string;
};

/** Deterministic pick of 1 quiz for the calendar day. */
export function getDailyQuiz(dateKey = todayKey()): DailyQuiz {
  const all = getAllQuizQuestions();
  if (all.length === 0) {
    return {
      id: "empty",
      question: "暂无题目",
      options: ["—"],
      answer: 0,
      explain: "",
      lessonSlug: "intro",
      lessonTitle: "—",
    };
  }
  let h = 0;
  for (let i = 0; i < dateKey.length; i++) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return all[h % all.length];
}

export function lastNDays(n: number, end = new Date()): string[] {
  const keys: string[] = [];
  const d = new Date(end);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(d.getDate() - i);
    const y = x.getFullYear();
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    keys.push(`${y}-${m}-${day}`);
  }
  return keys;
}
