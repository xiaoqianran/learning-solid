import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { APP_NAME, APP_VERSION_LABEL } from "@/lib/version";
import { BookOpen, X, Keyboard, FlaskConical } from "lucide-react";

const KEY = "solid-learn-welcome-v2-dismissed";

export function WelcomeBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* ignore */
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-lg rounded-xl border border-border bg-surface p-4 shadow-soft sm:p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
            <BookOpen className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-semibold text-fg">
              欢迎来到 {APP_NAME}{" "}
              <span className="font-mono text-xs text-primary">
                {APP_VERSION_LABEL}
              </span>
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted">
              <li className="flex items-center gap-1.5">
                <Keyboard className="h-3 w-3 shrink-0 text-primary" />
                ⌘K 搜课程 · 课内 ← → 切节
              </li>
              <li className="flex items-center gap-1.5">
                <FlaskConical className="h-3 w-3 shrink-0 text-primary" />
                先做「今日一题」，再进全栈工坊闯关
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to="/lesson/$slug"
                params={{ slug: "intro" }}
                onClick={dismiss}
                className="no-underline"
              >
                <Button size="sm">从第一节开始</Button>
              </Link>
              <Link to="/compare" onClick={dismiss} className="no-underline">
                <Button size="sm" variant="secondary">
                  Vue 用户对照
                </Button>
              </Link>
              <Button size="sm" variant="ghost" onClick={dismiss}>
                知道了
              </Button>
            </div>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="shrink-0 text-muted hover:text-fg"
            aria-label="关闭"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
