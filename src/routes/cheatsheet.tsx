import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookMarked, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cheatsheet")({
  component: CheatsheetPage,
});

type Entry = { k: string; v: string; tag?: string };

const SECTIONS: { id: string; title: string; color: string; items: Entry[] }[] = [
  {
    id: "signal",
    title: "响应式",
    color: "text-sky-400",
    items: [
      { k: "createSignal(0)", v: "返回 [get, set]；读 get()，写 set(v) / set(p => …)" },
      { k: "createMemo(() => …)", v: "缓存派生，依赖变才重算；读 memo()" },
      { k: "createEffect(() => …)", v: "副作用；追踪读到的 signal" },
      { k: "createStore(obj)", v: "深层代理；setStore('a','b', v)" },
      { k: "createResource(src, fetcher)", v: "异步；.loading / .error / refetch" },
      { k: "batch(() => …)", v: "合并多次写入，少触发" },
      { k: "untrack(() => …)", v: "读取但不订阅" },
      { k: "on(deps, fn)", v: "显式依赖的 effect 写法" },
    ],
  },
  {
    id: "jsx",
    title: "JSX / 控制流",
    color: "text-violet-400",
    items: [
      { k: "{expr}", v: "插值；signal 写 count()" },
      { k: "classList={{ on: flag() }}", v: "条件 class" },
      { k: "<Show when={x()}>", v: "条件渲染；fallback" },
      { k: "<For each={list()}>", v: "列表；回调 (item, index)" },
      { k: "<Index each={list()}>", v: "按索引；适合原始数组" },
      { k: "<Switch> / <Match>", v: "多分支" },
      { k: "<Suspense>", v: "Resource / 懒加载边界" },
      { k: "<Portal>", v: "挂到 body" },
      { k: "<Dynamic component={C}>", v: "动态组件" },
    ],
  },
  {
    id: "component",
    title: "组件",
    color: "text-emerald-400",
    items: [
      { k: "props.x", v: "响应式 props；少解构" },
      { k: "mergeProps(defaults, props)", v: "默认值且保持追踪" },
      { k: "splitProps(props, keys)", v: "拆分本地 / 透传" },
      { k: "children(() => props.children)", v: "安全解析 children" },
      { k: "createContext / useContext", v: "跨层注入" },
      { k: "lazy(() => import(...))", v: "代码分割" },
    ],
  },
  {
    id: "life",
    title: "生命周期",
    color: "text-amber-400",
    items: [
      { k: "onMount(fn)", v: "连上 DOM 后" },
      { k: "onCleanup(fn)", v: "销毁清理" },
      { k: "onError(fn)", v: "错误边界回调" },
      { k: "ref={el => …}", v: "DOM 引用" },
      { k: "use:directive={arg}", v: "自定义指令" },
    ],
  },
  {
    id: "router",
    title: "路由 / Start",
    color: "text-rose-400",
    items: [
      { k: "@solidjs/router", v: "Router / Route / A / useParams" },
      { k: "useNavigate()", v: "命令式跳转" },
      { k: "SolidStart", v: "文件系统路由 + SSR + server$" },
      { k: "render(() => <App />, el)", v: "solid-js/web 挂载" },
    ],
  },
  {
    id: "pitfall",
    title: "坑",
    color: "text-orange-400",
    items: [
      { k: "解构 props/store", v: "可能丢追踪 → 在 JSX 里读 props.x" },
      { k: "count 忘了 ()", v: "读的是函数本身" },
      { k: "在 if 里 createSignal", v: "破坏稳定拓扑" },
      { k: "effect 当派生", v: "该用 memo" },
      { k: "list.map 替代 For", v: "可能失去细粒度复用" },
    ],
  },
];

function CheatsheetPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return SECTIONS;
    return SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (it) =>
          it.k.toLowerCase().includes(s) || it.v.toLowerCase().includes(s),
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [q]);

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <BookMarked className="h-3.5 w-3.5" />
          速查
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg">
          Solid 速查表
        </h1>
        <p className="mt-2 text-sm text-muted">
          写码时扫一眼：Signal · 控制流 · 组件 · 路由
        </p>
      </header>

      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索 API…"
          className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-3 text-sm text-fg outline-none ring-primary/30 focus:ring-2"
        />
      </div>

      <div className="space-y-6">
        {filtered.map((sec) => (
          <section key={sec.id}>
            <h2 className={cn("mb-2 font-display text-sm font-semibold", sec.color)}>
              {sec.title}
            </h2>
            <ul className="overflow-hidden rounded-xl border border-border divide-y divide-border">
              {sec.items.map((it) => (
                <li
                  key={it.k}
                  className="grid gap-1 bg-surface px-3 py-2.5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-3"
                >
                  <code className="font-mono text-xs text-primary">{it.k}</code>
                  <span className="text-sm text-muted">{it.v}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
