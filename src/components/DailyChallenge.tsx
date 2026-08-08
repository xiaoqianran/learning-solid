import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getDailyQuiz } from "@/lib/daily";
import { todayKey } from "@/store/progress";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sparkles, CheckCircle2, XCircle } from "lucide-react";

const STORAGE_PREFIX = "solid-learn-daily-v1:";

export function DailyChallenge() {
  const day = todayKey();
  const quiz = useMemo(() => getDailyQuiz(day), [day]);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_PREFIX + day) != null;
  });
  const [savedChoice, setSavedChoice] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem(STORAGE_PREFIX + day);
    if (raw == null) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  });
  const checkInToday = useProgress((s) => s.checkInToday);
  const addWrong = useProgress((s) => s.addWrong);

  const effectiveChoice = revealed ? (savedChoice ?? choice) : choice;
  const correct = effectiveChoice === quiz.answer;

  function submit() {
    if (choice === null) return;
    setRevealed(true);
    setSavedChoice(choice);
    try {
      localStorage.setItem(STORAGE_PREFIX + day, String(choice));
    } catch {
      /* ignore */
    }
    checkInToday();
    if (choice !== quiz.answer) {
      addWrong({
        id: `daily:${day}:${quiz.id}`,
        lessonSlug: quiz.lessonSlug,
        question: quiz.question,
        options: quiz.options,
        answer: quiz.answer,
        explain: quiz.explain,
        wrongChoice: choice,
      });
    }
  }

  return (
    <section className="rounded-xl border border-border bg-surface p-4 shadow-soft sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            今日一题
          </p>
          <h2 className="mt-1 font-display text-base font-semibold text-fg">
            {day} · 每日挑战
          </h2>
        </div>
        <Link
          to="/lesson/$slug"
          params={{ slug: quiz.lessonSlug }}
          className="text-xs text-muted no-underline hover:text-primary"
        >
          来自：{quiz.lessonTitle}
        </Link>
      </div>

      <p className="mt-4 text-sm font-medium text-fg">{quiz.question}</p>
      <div className="mt-3 grid gap-2">
        {quiz.options.map((opt, oi) => {
          let cls = "border-border bg-surface-2 hover:border-border-strong";
          if (revealed) {
            if (oi === quiz.answer) cls = "border-primary/50 bg-primary-soft";
            else if (oi === effectiveChoice) cls = "border-danger/40 bg-danger/10";
            else cls = "border-border bg-surface-2 opacity-70";
          } else if (choice === oi) {
            cls = "border-primary bg-primary-soft";
          }
          return (
            <button
              key={oi}
              type="button"
              disabled={revealed}
              onClick={() => setChoice(oi)}
              className={cn(
                "rounded-md border px-3 py-2.5 text-left text-sm transition-colors",
                cls,
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {revealed ? (
        <p
          className={cn(
            "mt-3 flex items-start gap-1.5 text-xs",
            correct ? "text-primary" : "text-warn",
          )}
        >
          {correct ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          )}
          {quiz.explain}
          {correct ? " · 已记入今日打卡" : " · 已收入错题本"}
        </p>
      ) : (
        <Button className="mt-4" size="sm" disabled={choice === null} onClick={submit}>
          提交今日题
        </Button>
      )}
    </section>
  );
}
