import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import { LESSONS } from "@/data/lessons";
import {
  Award,
  BookMarked,
  BookOpen,
  BookX,
  Code2,
  FlaskConical,
  LayoutDashboard,
  Search,
  Server,
  ArrowLeftRight,
} from "lucide-react";

type ToolItem = {
  id: string;
  label: string;
  keywords?: string;
  icon: typeof Search;
  run: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function closeAnd(fn: () => void) {
    setOpen(false);
    fn();
  }

  const tools: ToolItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "课程首页",
        keywords: "home index",
        icon: BookOpen,
        run: () => void navigate({ to: "/" }),
      },
      {
        id: "studio",
        label: "全栈工坊",
        keywords: "api crud",
        icon: Server,
        run: () => void navigate({ to: "/studio" }),
      },
      {
        id: "cheat",
        label: "速查表",
        icon: BookMarked,
        run: () => void navigate({ to: "/cheatsheet" }),
      },
      {
        id: "play",
        label: "组件实验室",
        keywords: "sfc editor",
        icon: Code2,
        run: () => void navigate({ to: "/playground" }),
      },
      {
        id: "hub",
        label: "学习中心",
        keywords: "progress",
        icon: LayoutDashboard,
        run: () => void navigate({ to: "/hub" }),
      },
      {
        id: "lab",
        label: "练习场",
        keywords: "quiz",
        icon: FlaskConical,
        run: () => void navigate({ to: "/lab" }),
      },
      {
        id: "mistakes",
        label: "错题本",
        icon: BookX,
        run: () => void navigate({ to: "/mistakes" }),
      },
      {
        id: "cert",
        label: "结业证明",
        icon: Award,
        run: () => void navigate({ to: "/certificate" }),
      },
      {
        id: "compare",
        label: "React / Vue ↔ Solid",
        keywords: "vue migrate",
        icon: ArrowLeftRight,
        run: () => void navigate({ to: "/compare" }),
      },
    ],
    [navigate],
  );

  const lessonItems = useMemo(
    () =>
      LESSONS.map((l, i) => ({
        id: l.slug,
        label: `${String(i + 1).padStart(2, "0")} ${l.title}`,
        summary: l.summary,
        slug: l.slug,
      })),
    [],
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-9 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-fg md:inline-flex"
        aria-label="打开命令面板"
      >
        <Search className="h-3.5 w-3.5" />
        <span>搜索</span>
        <kbd className="rounded-sm bg-surface-3 px-1.5 py-0.5 font-mono text-[10px] text-subtle">
          ⌘K
        </kbd>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-fg md:hidden"
        aria-label="搜索"
      >
        <Search className="h-4 w-4" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
          <button
            type="button"
            className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
            aria-label="关闭"
            onClick={() => setOpen(false)}
          />
          <Command
            label="命令面板"
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-soft"
          >
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="h-4 w-4 shrink-0 text-subtle" />
              <Command.Input
                placeholder="搜索课程、工具…"
                className="h-12 w-full bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
              />
            </div>
            <Command.List className="scrollbar-thin max-h-[min(22rem,50vh)] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
                没有匹配项
              </Command.Empty>
              <Command.Group
                heading="工具"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle"
              >
                {tools.map((t) => {
                  const Icon = t.icon;
                  return (
                    <Command.Item
                      key={t.id}
                      value={`${t.label} ${t.keywords ?? ""}`}
                      onSelect={() => closeAnd(t.run)}
                      className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-fg aria-selected:bg-primary-soft aria-selected:text-primary"
                    >
                      <Icon className="h-4 w-4 shrink-0 opacity-70" />
                      {t.label}
                    </Command.Item>
                  );
                })}
              </Command.Group>
              <Command.Group
                heading="课程"
                className="mt-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle"
              >
                {lessonItems.map((l) => (
                  <Command.Item
                    key={l.id}
                    value={`${l.label} ${l.summary} ${l.id}`}
                    onSelect={() =>
                      closeAnd(() =>
                        void navigate({
                          to: "/lesson/$slug",
                          params: { slug: l.slug },
                        }),
                      )
                    }
                    className="cursor-pointer rounded-md px-2.5 py-2 text-sm text-fg aria-selected:bg-primary-soft aria-selected:text-primary"
                  >
                    <span className="block">{l.label}</span>
                    <span className="block text-xs text-muted">{l.summary}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
            <div className="border-t border-border px-3 py-2 text-[10px] text-subtle">
              ↑↓ 选择 · Enter 打开 · Esc 关闭
            </div>
          </Command>
        </div>
      ) : null}
    </>
  );
}
