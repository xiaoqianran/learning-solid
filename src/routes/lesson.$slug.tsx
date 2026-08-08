import { trackLabel } from "@/lib/nav";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
  getAdjacent,
  getLesson,
  getLessonIndex,
  LESSONS,
} from "@/data/lessons";
import { CodeBlock } from "@/components/CodeBlock";
import { InteractiveDemo } from "@/components/demos/InteractiveDemos";
import { Quiz } from "@/components/Quiz";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/store/progress";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Clock,
  Lightbulb,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { LessonProgress } from "@/components/LessonProgress";

export const Route = createFileRoute("/lesson/$slug")({
  component: LessonPage,
});

function LessonPage() {
  const { slug } = Route.useParams();
  const lesson = getLesson(slug);
  if (!lesson) {
    throw notFound();
  }

  const idx = getLessonIndex(slug);
  const { prev, next } = getAdjacent(slug);
  const completed = useProgress((s) => s.completed);
  const markComplete = useProgress((s) => s.markComplete);
  const markVisited = useProgress((s) => s.markVisited);
  const mastered = useProgress((s) => s.mastered);
  const bookmarks = useProgress((s) => s.bookmarks);
  const toggleBookmark = useProgress((s) => s.toggleBookmark);
  const notes = useProgress((s) => s.notes);
  const setNote = useProgress((s) => s.setNote);
  const checkInToday = useProgress((s) => s.checkInToday);
  const done = completed.includes(slug);
  const bookmarked = bookmarks.includes(slug);
  const [note, setNoteLocal] = useState(notes[slug] ?? "");

  const navigate = useNavigate();

  const outline = lesson.blocks
    .map((b, i) => {
      if (b.type === "text" && b.title)
        return { id: `blk-${i}`, label: b.title };
      if (b.type === "code" && b.title)
        return { id: `blk-${i}`, label: b.title };
      if (b.type === "demo") return { id: `blk-${i}`, label: b.title };
      if (b.type === "quiz") return { id: `blk-${i}`, label: "小测验" };
      return null;
    })
    .filter(Boolean) as { id: string; label: string }[];

  useEffect(() => {
    window.scrollTo({ top: 0 });
    markVisited(slug);
    setNoteLocal(notes[slug] ?? "");
  }, [slug, notes]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable) {
        return;
      }
      if (e.key === "ArrowLeft" && prev) {
        e.preventDefault();
        void navigate({ to: "/lesson/$slug", params: { slug: prev.slug } });
      }
      if (e.key === "ArrowRight" && next) {
        e.preventDefault();
        void navigate({ to: "/lesson/$slug", params: { slug: next.slug } });
      }
      if ((e.key === "m" || e.key === "M") && !done) {
        e.preventDefault();
        markComplete(slug);
        checkInToday();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, prev, next, done, markComplete, checkInToday, slug]);

  return (
    <article className="mx-auto max-w-3xl pb-20">
      <LessonProgress />
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link to="/" className="text-muted no-underline hover:text-fg">
          课程首页
        </Link>
        <span className="text-subtle">/</span>
        <span className="text-fg">
          第 {idx + 1}/{LESSONS.length} 节
        </span>
        <span className="rounded-full bg-surface-3 px-2 py-0.5 text-[10px]">
          {trackLabel(lesson.track)}
        </span>
      </div>

      <header className="border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-primary">
            {lesson.level}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted">
            <Clock className="h-3.5 w-3.5" />
            约 {lesson.minutes} 分钟
          </span>
          {done ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] text-primary">
              <Check className="h-3 w-3" />
              已完成
            </span>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {lesson.title}
          </h1>
          <button
            type="button"
            onClick={() => toggleBookmark(slug)}
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-md border px-3 text-sm transition-colors",
              bookmarked
                ? "border-primary/40 bg-primary-soft text-primary"
                : "border-border bg-surface text-muted hover:text-fg",
            )}
          >
            {bookmarked ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
            {bookmarked ? "已收藏" : "收藏"}
          </button>
        </div>
        <p className="mt-2 text-base text-muted">{lesson.summary}</p>
        {outline.length > 1 ? (
          <nav className="mt-4 flex flex-wrap gap-1.5" aria-label="本节目录">
            <span className="mr-1 self-center text-[10px] uppercase tracking-wider text-subtle">
              本节目录
            </span>
            {outline.map((o) => (
              <a
                key={o.id}
                href={`#${o.id}`}
                className="rounded-full bg-surface-3 px-2.5 py-1 text-[11px] text-muted no-underline hover:bg-primary-soft hover:text-primary"
              >
                {o.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <div className="mt-8 space-y-8">
        {lesson.blocks.map((block, i) => {
          const bid = `blk-${i}`;
          if (block.type === "text") {
            return (
              <section key={i} id={bid}>
                {block.title ? (
                  <h2 className="mb-2 font-display text-lg font-semibold text-fg">
                    {block.title}
                  </h2>
                ) : null}
                <p className="text-[15px] leading-relaxed text-muted whitespace-pre-line">
                  {block.body}
                </p>
              </section>
            );
          }
          if (block.type === "code") {
            return (
              <div key={i} id={bid}>
                <CodeBlock
                  code={block.code}
                  title={block.title}
                  lang={block.lang}
                />
              </div>
            );
          }
          if (block.type === "tip") {
            return (
              <aside
                key={i}
                id={bid}
                className="flex gap-3 rounded-lg border border-border bg-surface-2 px-4 py-3"
              >
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted">{block.body}</p>
              </aside>
            );
          }
          if (block.type === "demo") {
            return (
              <div key={i} id={bid}>
                <InteractiveDemo
                  kind={block.kind}
                  title={block.title}
                  hint={block.hint}
                />
              </div>
            );
          }
          if (block.type === "quiz") {
            return (
              <div key={i} id={bid}>
                <Quiz slug={slug} questions={block.questions} />
              </div>
            );
          }
          return null;
        })}
      </div>

      <section className="mt-10 rounded-xl border border-border bg-surface p-4 sm:p-5">
        <h2 className="font-display text-base font-semibold text-fg">
          本节笔记
        </h2>
        <p className="mt-1 text-xs text-muted">自动保存在本机，仅你可见</p>
        <textarea
          value={note}
          onChange={(e) => setNoteLocal(e.target.value)}
          onBlur={() => setNote(slug, note)}
          rows={4}
          placeholder="记下重点、疑问或代码片段…"
          className="mt-3 w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-subtle"
        />
      </section>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        {!done ? (
          <Button
            variant="secondary"
            onClick={() => {
              markComplete(slug);
              checkInToday();
            }}
          >
            <Check className="h-4 w-4" />
            标记本节完成
          </Button>
        ) : null}
      </div>

      <p className="mt-8 text-center text-[11px] text-subtle">
        键盘 ← → 切节 · M 标记完成（输入框内除外）
      </p>

      <nav className="mt-3 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            to="/lesson/$slug"
            params={{ slug: prev.slug }}
            className="no-underline"
          >
            <div className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-2">
              <p className="inline-flex items-center gap-1 text-xs text-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                上一节
              </p>
              <p className="mt-1 font-medium text-fg">{prev.title}</p>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            to="/lesson/$slug"
            params={{ slug: next.slug }}
            className="no-underline sm:text-right"
          >
            <div className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-2">
              <p className="inline-flex items-center gap-1 text-xs text-muted sm:justify-end">
                下一节
                <ArrowRight className="h-3.5 w-3.5" />
              </p>
              <p className="mt-1 font-medium text-fg">{next.title}</p>
            </div>
          </Link>
        ) : (
          <Link to="/certificate" className="no-underline sm:text-right">
            <div className="rounded-xl border border-primary/30 bg-primary-soft p-4">
              <p className="text-xs text-primary">全部学完了？</p>
              <p className="mt-1 font-medium text-fg">查看结业证明</p>
            </div>
          </Link>
        )}
      </nav>
    </article>
  );
}
