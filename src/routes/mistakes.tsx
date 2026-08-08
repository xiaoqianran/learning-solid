import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useProgress, type WrongItem } from "@/store/progress";
import { LESSONS } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BookX,
  Trash2,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Play,
} from "lucide-react";

export const Route = createFileRoute("/mistakes")({
  component: MistakesPage,
});

function MistakesPage() {
  const wrongBook = useProgress((s) => s.wrongBook);
  const clearWrong = useProgress((s) => s.clearWrong);
  const clearAllWrong = useProgress((s) => s.clearAllWrong);
  const checkInToday = useProgress((s) => s.checkInToday);

  const [mode, setMode] = useState<"list" | "drill">("list");
  /** Snapshot of items for this drill round (ids may be cleared mid-round). */
  const [queue, setQueue] = useState<WrongItem[]>([]);
  const [cursor, setCursor] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [clearedThisRound, setClearedThisRound] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[cursor];

  function startDrill() {
    if (wrongBook.length === 0) return;
    setQueue([...wrongBook]);
    setCursor(0);
    setChoice(null);
    setRevealed(false);
    setClearedThisRound(0);
    setFinished(false);
    setMode("drill");
  }

  function submitDrill() {
    if (choice === null || !current) return;
    setRevealed(true);
    if (choice === current.answer) {
      clearWrong(current.id);
      setClearedThisRound((n) => n + 1);
    }
  }

  function nextDrill() {
    if (cursor >= queue.length - 1) {
      setFinished(true);
      checkInToday();
      return;
    }
    setCursor((c) => c + 1);
    setChoice(null);
    setRevealed(false);
  }

  return (
    <div className="mx-auto max-w-2xl pb-16">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
            <BookX className="h-3.5 w-3.5" />
            错题本
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-fg">
            复习错题
          </h1>
          <p className="mt-1 text-sm text-muted">
            测验 / 练习场 / 今日一题答错会收录 · 重练答对自动移除
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {wrongBook.length > 0 && mode === "list" ? (
            <>
              <Button size="sm" onClick={startDrill}>
                <Play className="h-3.5 w-3.5" />
                开始重练
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => clearAllWrong()}
              >
                清空全部
              </Button>
            </>
          ) : null}
          {mode === "drill" ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setMode("list");
                setFinished(false);
              }}
            >
              返回列表
            </Button>
          ) : null}
        </div>
      </header>

      {mode === "drill" ? (
        finished ? (
          <section className="rounded-xl border border-border bg-surface p-6 text-center">
            <p className="font-display text-lg font-semibold text-fg">
              本轮结束
            </p>
            <p className="mt-2 text-sm text-muted">
              清除{" "}
              <span className="font-mono text-primary">{clearedThisRound}</span>{" "}
              道 · 错题本剩余{" "}
              <span className="font-mono text-fg">{wrongBook.length}</span> 道
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {wrongBook.length > 0 ? (
                <Button onClick={startDrill}>
                  <RotateCcw className="h-4 w-4" />
                  再练一轮
                </Button>
              ) : null}
              <Button variant="secondary" onClick={() => setMode("list")}>
                返回列表
              </Button>
            </div>
          </section>
        ) : current ? (
          <section className="rounded-xl border border-border bg-surface p-5 shadow-soft">
            <div className="mb-4 flex items-center justify-between text-xs text-muted">
              <span>
                第 {cursor + 1} / {queue.length} 题
              </span>
              <span className="text-primary">
                {LESSONS.find((l) => l.slug === current.lessonSlug)?.title ??
                  current.lessonSlug}
              </span>
            </div>
            <p className="text-base font-medium text-fg">{current.question}</p>
            <div className="mt-4 grid gap-2">
              {current.options.map((opt, oi) => {
                let cls =
                  "border-border bg-surface-2 hover:border-border-strong";
                if (revealed) {
                  if (oi === current.answer)
                    cls = "border-primary/50 bg-primary-soft";
                  else if (oi === choice) cls = "border-danger/40 bg-danger/10";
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
                  choice === current.answer ? "text-primary" : "text-warn",
                )}
              >
                {choice === current.answer ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                )}
                {current.explain}
                {choice === current.answer ? " · 已移出错题本" : " · 仍保留"}
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-2">
              {!revealed ? (
                <Button onClick={submitDrill} disabled={choice === null}>
                  确认
                </Button>
              ) : (
                <Button onClick={nextDrill}>
                  {cursor >= queue.length - 1 ? "查看结果" : "下一题"}
                </Button>
              )}
            </div>
          </section>
        ) : null
      ) : wrongBook.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border px-4 py-12 text-center">
          <p className="text-sm text-muted">暂无错题，去测验或练习场练练手</p>
          <Link
            to="/lab"
            className="mt-3 inline-block text-sm text-primary no-underline hover:underline"
          >
            打开练习场
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {wrongBook.map((item) => {
            const lesson = LESSONS.find((l) => l.slug === item.lessonSlug);
            return (
              <li
                key={item.id}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-primary">
                      {lesson?.title ?? item.lessonSlug}
                    </p>
                    <p className="mt-1 text-sm font-medium text-fg">
                      {item.question}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => clearWrong(item.id)}
                    className="shrink-0 text-muted hover:text-danger"
                    aria-label="移除"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 space-y-1 text-xs">
                  <p className="text-warn">
                    你的选择：{item.options[item.wrongChoice]}
                  </p>
                  <p className="text-primary">
                    正确：{item.options[item.answer]}
                  </p>
                  <p className="text-muted">{item.explain}</p>
                </div>
                <Link
                  to="/lesson/$slug"
                  params={{ slug: item.lessonSlug }}
                  className="mt-3 inline-block text-xs text-muted no-underline hover:text-primary"
                >
                  回到对应课程
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
