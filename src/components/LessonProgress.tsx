import { useEffect, useState } from "react";

/** Thin Catppuccin gradient bar tracking article scroll. */
export function LessonProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    function onScroll() {
      const el = document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      if (scrollable <= 0) {
        setPct(0);
        return;
      }
      setPct(Math.min(100, Math.round((el.scrollTop / scrollable) * 100)));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="lesson-progress" aria-hidden>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
