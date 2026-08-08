import { useEffect, useRef, useState } from "react";
import type { DemoKind } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Plus, Trash2, Check, RotateCcw } from "lucide-react";

export function InteractiveDemo({
  kind,
  title,
  hint,
}: {
  kind: DemoKind;
  title: string;
  hint?: string;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            交互 Demo
          </p>
          <h3 className="mt-0.5 font-display text-base font-semibold text-fg">
            {title}
          </h3>
        </div>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[10px] text-primary">
          live
        </span>
      </div>
      <div className="p-4 sm:p-5">
        {hint ? <p className="mb-4 text-sm text-muted">{hint}</p> : null}
        <DemoBody kind={kind} />
      </div>
    </section>
  );
}

function DemoBody({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "counter":
      return <CounterDemo />;
    case "template":
      return <TemplateDemo />;
    case "state-reactive":
      return <StateReactiveDemo />;
    case "derived":
      return <DerivedDemo />;
    case "list":
      return <ListDemo />;
    case "events":
      return <EventsDemo />;
    case "form":
      return <FormDemo />;
    case "component":
      return <ComponentDemo />;
    case "lifecycle":
      return <LifecycleDemo />;
    case "todo":
      return <TodoDemo />;
    case "router":
      return <RouterDemo />;
    case "store":
      return <StoreDemo />;
    case "challenge":
      return <ChallengeDemo />;
    case "snippets":
      return <SnippetsDemo />;
    case "context":
      return <ContextDemo />;
    case "async":
      return <AsyncDemo />;
    case "guard":
      return <GuardDemo />;
    case "validate":
      return <ValidateDemo />;
    case "portal":
      return <PortalDemo />;
    case "each-key":
      return <EachKeyDemo />;
    case "action":
      return <ActionDemo />;
    default:
      return null;
  }
}

function Panel({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface-2 p-3 sm:p-4",
        className,
      )}
    >
      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
        {label}
      </p>
      {children}
    </div>
  );
}

function CounterDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="markup">
        <p className="font-mono text-sm text-code-fg">
          点了 <span className="text-primary">{count}</span> 次
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => setCount((c) => c + 1)}>count++</Button>
          <Button variant="secondary" onClick={() => setCount(0)}>
            重置
          </Button>
        </div>
      </Panel>
      <Panel label="createSignal">
        <pre className="font-mono text-xs leading-relaxed text-code-fg">
          {`const [count, setCount] = createSignal(${count})\n// 读 count() · 写 setCount`}
        </pre>
      </Panel>
    </div>
  );
}

function TemplateDemo() {
  const [msg, setMsg] = useState("你好，Solid");
  const [active, setActive] = useState(true);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="控制数据">
        <label className="block text-xs text-muted">msg</label>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-border bg-bg px-3 text-sm text-fg"
        />
        <label className="mt-3 flex items-center gap-2 text-sm text-fg">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-primary)]"
          />
          active
        </label>
      </Panel>
      <Panel label="渲染结果">
        <p className="text-sm">
          {"{msg} → "}
          <span className="text-primary">{msg}</span>
        </p>
        <p
          className={cn(
            "mt-2 rounded-md px-2 py-1 text-sm",
            active ? "bg-primary-soft text-primary" : "bg-surface-3 text-muted",
          )}
        >
          class:active → {active ? "active" : "inactive"}
        </p>
        {active ? (
          <p className="mt-2 text-xs text-muted">{"{#if active} 可见 {/if}"}</p>
        ) : (
          <p className="mt-2 text-xs text-subtle">if 块已卸载</p>
        )}
      </Panel>
    </div>
  );
}

function StateReactiveDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Solid");
  const [n, setN] = useState(1);
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Panel label="const [count, setCount] = createSignal(0)">
        <p className="font-mono text-2xl font-semibold tabular-nums text-primary">
          {count}
        </p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" onClick={() => setCount((c) => c + 1)}>
            count++
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setCount(0)}>
            归零
          </Button>
        </div>
      </Panel>
      <Panel label="const [user, setUser] = createSignal({ name, n })">
        <p className="text-sm">
          name: <span className="text-primary">{name}</span>
        </p>
        <p className="mt-1 text-sm">
          n: <span className="font-mono text-primary">{n}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => setName((x) => (x === "Solid" ? "Signals" : "Solid"))}>
            改 name
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setN((x) => x + 1)}>
            user.n++
          </Button>
        </div>
      </Panel>
    </div>
  );
}

function DerivedDemo() {
  const [first, setFirst] = useState("Ada");
  const [last, setLast] = useState("Lovelace");
  const full = `${first} ${last}`;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="源状态">
        <label className="block text-xs text-muted">first</label>
        <input
          value={first}
          onChange={(e) => setFirst(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
        />
        <label className="mt-3 block text-xs text-muted">last</label>
        <input
          value={last}
          onChange={(e) => setLast(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
        />
      </Panel>
      <Panel label="createMemo">
        <p className="font-mono text-xs text-subtle">
          {`let full = createMemo(\`\${first} \${last}\`)`}
        </p>
        <p className="mt-3 text-2xl font-semibold text-primary">{full}</p>
      </Panel>
    </div>
  );
}

function ListDemo() {
  const [items, setItems] = useState([
    { id: 1, name: "组件" },
    { id: 2, name: "Memo" },
    { id: 3, name: "SolidStart" },
  ]);
  const [nextId, setNextId] = useState(4);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() => {
            setItems((xs) => [...xs, { id: nextId, name: `项 ${nextId}` }]);
            setNextId((n) => n + 1);
          }}
        >
          <Plus className="h-3.5 w-3.5" /> 添加
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setItems((xs) => xs.slice(0, -1))}
          disabled={items.length === 0}
        >
          弹出末项
        </Button>
      </div>
      <Panel label="<For each={items}>{(item) => …}">
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between rounded-md bg-bg px-3 py-2 text-sm"
            >
              <span>
                <span className="mr-2 font-mono text-xs text-subtle">#{item.id}</span>
                {item.name}
              </span>
              <button
                type="button"
                className="text-muted hover:text-danger"
                onClick={() => setItems((xs) => xs.filter((x) => x.id !== item.id))}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
          {items.length === 0 ? (
            <li className="text-sm text-muted">{`{:else} 暂无数据`}</li>
          ) : null}
        </ul>
      </Panel>
    </div>
  );
}

function EventsDemo() {
  const [log, setLog] = useState<string[]>([]);
  const push = (m: string) => setLog((xs) => [m, ...xs].slice(0, 6));
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="事件">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => push("onclick")}>
            onclick
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={(e) => {
              e.preventDefault();
              push("preventDefault");
            }}
          >
            preventDefault
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onDoubleClick={() => push("dblclick")}
          >
            双击
          </Button>
        </div>
      </Panel>
      <Panel label="事件日志">
        <ul className="font-mono text-xs text-code-fg space-y-1">
          {log.length === 0 ? <li className="text-subtle">（空）</li> : null}
          {log.map((l, i) => (
            <li key={i}>→ {l}</li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function FormDemo() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(18);
  const [ok, setOk] = useState(false);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="value + onInput">
        <label className="block text-xs text-muted">value + onInput name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
          placeholder="你的名字"
        />
        <label className="mt-3 block text-xs text-muted">value + onInput age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="mt-1 h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
        />
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={ok}
            onChange={(e) => setOk(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-primary)]"
          />
          bind:checked 同意条款
        </label>
      </Panel>
      <Panel label="状态快照">
        <pre className="font-mono text-xs text-code-fg">
          {JSON.stringify({ name, age, ok }, null, 2)}
        </pre>
      </Panel>
    </div>
  );
}

function ComponentDemo() {
  const [title, setTitle] = useState("Hello Solid");
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="父组件">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
        />
        <p className="mt-2 text-xs text-muted">传给子：title prop</p>
      </Panel>
      <Panel label="子组件 Card">
        <div className="rounded-md border border-primary/30 bg-primary-soft px-3 py-3">
          <p className="text-xs text-primary">Card.tsx</p>
          <p className="mt-1 font-medium text-fg">{title}</p>
        </div>
      </Panel>
    </div>
  );
}

function LifecycleDemo() {
  const [ticks, setTicks] = useState(0);
  const [mounted, setMounted] = useState(true);
  useEffect(() => {
    if (!mounted) return;
    const id = setInterval(() => setTicks((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [mounted]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setMounted((m) => !m)}>
          {mounted ? "卸载组件" : "挂载组件"}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setTicks(0)}>
          <RotateCcw className="h-3.5 w-3.5" /> 重置计数
        </Button>
      </div>
      {mounted ? (
        <Panel label="onMount → setInterval + destroy 清理">
          <p className="font-mono text-3xl tabular-nums text-primary">{ticks}s</p>
          <p className="mt-2 text-xs text-muted">卸载时 clearInterval，避免泄漏</p>
        </Panel>
      ) : (
        <Panel label="已卸载">
          <p className="text-sm text-muted">定时器已清理</p>
        </Panel>
      )}
    </div>
  );
}

function TodoDemo() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>([
    { id: 1, text: "学 Signal", done: true },
    { id: 2, text: "搭 SolidStart", done: false },
  ]);
  const [id, setId] = useState(3);
  return (
    <div className="space-y-3">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setTodos((xs) => [...xs, { id, text: text.trim(), done: false }]);
          setId((n) => n + 1);
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="新任务…"
          className="h-10 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-sm"
        />
        <Button type="submit" size="sm">
          添加
        </Button>
      </form>
      <ul className="space-y-1.5">
        {todos.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-2 rounded-md border border-border bg-surface-2 px-3 py-2 text-sm"
          >
            <button
              type="button"
              onClick={() =>
                setTodos((xs) =>
                  xs.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)),
                )
              }
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-sm border",
                t.done ? "border-primary bg-primary text-primary-fg" : "border-border",
              )}
            >
              {t.done ? <Check className="h-3 w-3" /> : null}
            </button>
            <span className={cn("flex-1", t.done && "text-muted line-through")}>
              {t.text}
            </span>
            <button
              type="button"
              className="text-muted hover:text-danger"
              onClick={() => setTodos((xs) => xs.filter((x) => x.id !== t.id))}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RouterDemo() {
  const [path, setPath] = useState("/");
  const pages: Record<string, string> = {
    "/": "首页 App 路由",
    "/about": "关于页",
    "/blog/hello": "动态 [slug]=hello",
  };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {Object.keys(pages).map((p) => (
          <Button
            key={p}
            size="sm"
            variant={path === p ? "default" : "secondary"}
            onClick={() => setPath(p)}
          >
            {p}
          </Button>
        ))}
      </div>
      <Panel label="当前路由">
        <p className="font-mono text-sm text-primary">{path}</p>
        <p className="mt-2 text-sm text-muted">{pages[path]}</p>
      </Panel>
    </div>
  );
}

function StoreDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="createStore">
        <p className="font-mono text-3xl tabular-nums text-primary">{count}</p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" onClick={() => setCount((c) => c + 1)}>
            $count++
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setCount(0)}>
            set(0)
          </Button>
        </div>
      </Panel>
      <Panel label="订阅">
        <pre className="font-mono text-xs text-code-fg whitespace-pre-wrap">
          {`// store.ts\nexport const count = writable(${count})\n\n// 组件模板\n{$count}  // 自动 subscribe`}
        </pre>
      </Panel>
    </div>
  );
}

function ChallengeDemo() {
  const [broken, setBroken] = useState(true);
  const [items, setItems] = useState(["a", "b", "c"]);
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        {broken
          ? "Bug：用 index 当 key 且原地反转，输入会「跟着 index 跑」。"
          : "已修复：用稳定 id 作为 key。"}
      </p>
      <Button size="sm" onClick={() => setBroken((b) => !b)}>
        {broken ? "应用修复" : "看 Bug 版"}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setItems((xs) => [...xs].reverse())}
      >
        反转列表
      </Button>
      <Panel label={broken ? "key=index（错误）" : "key=id（正确）"}>
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={broken ? i : item} className="flex items-center gap-2">
              <span className="w-8 font-mono text-xs text-subtle">{item}</span>
              <input
                defaultValue=""
                placeholder="输入…"
                className="h-9 flex-1 rounded-md border border-border bg-bg px-2 text-sm"
              />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function SnippetsDemo() {
  const names = ["Ada", "Grace", "Lin"];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel label="children 插槽">
        <pre className="font-mono text-xs text-code-fg whitespace-pre-wrap">
          {`{#snippet chip(name)}\n  <span class="chip">{name}</span>\n{/snippet}`}
        </pre>
      </Panel>
      <Panel label="children()">
        <div className="flex flex-wrap gap-2">
          {names.map((n) => (
            <span
              key={n}
              className="rounded-full bg-primary-soft px-3 py-1 text-sm text-primary"
            >
              {n}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function ContextDemo() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  return (
    <div className="space-y-3">
      <Panel label="祖先 ThemeCtx.Provider">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={theme === "dark" ? "default" : "secondary"}
            onClick={() => setTheme("dark")}
          >
            dark
          </Button>
          <Button
            size="sm"
            variant={theme === "light" ? "default" : "secondary"}
            onClick={() => setTheme("light")}
          >
            light
          </Button>
        </div>
      </Panel>
      <Panel
        label="后代 getContext('theme')"
        className={theme === "light" ? "!bg-fg !text-bg border-fg/20" : undefined}
      >
        <p className="text-sm">
          当前主题：<strong>{theme}</strong>
        </p>
      </Panel>
    </div>
  );
}

function AsyncDemo() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [data, setData] = useState<string | null>(null);
  async function load(fail = false) {
    setStatus("loading");
    setData(null);
    await new Promise((r) => setTimeout(r, 800));
    if (fail) {
      setStatus("err");
      return;
    }
    setData("note #" + Math.floor(Math.random() * 100));
    setStatus("ok");
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => load(false)} disabled={status === "loading"}>
          加载成功
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => load(true)}
          disabled={status === "loading"}
        >
          加载失败
        </Button>
      </div>
      <Panel label="三态">
        {status === "idle" && <p className="text-sm text-muted">idle</p>}
        {status === "loading" && <p className="text-sm text-primary">loading…</p>}
        {status === "ok" && (
          <p className="text-sm text-fg">
            data: <span className="font-mono text-primary">{data}</span>
          </p>
        )}
        {status === "err" && <p className="text-sm text-danger">error: 请求失败</p>}
      </Panel>
    </div>
  );
}

function GuardDemo() {
  const [authed, setAuthed] = useState(false);
  const [page, setPage] = useState<"public" | "secret">("public");
  function go(target: "public" | "secret") {
    if (target === "secret" && !authed) {
      setPage("public");
      return;
    }
    setPage(target);
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={authed ? "secondary" : "default"} onClick={() => setAuthed((a) => !a)}>
          {authed ? "退出" : "登录"}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => go("public")}>
          公开页
        </Button>
        <Button size="sm" variant="secondary" onClick={() => go("secret")}>
          私密页
        </Button>
      </div>
      <Panel label="Navigate / 鉴权心智">
        <p className="text-sm">
          登录态：{" "}
          <span className={authed ? "text-primary" : "text-warn"}>
            {authed ? "已登录" : "游客"}
          </span>
        </p>
        <p className="mt-2 text-sm text-muted">
          当前页：{page === "secret" ? "私密内容 🔒" : "公开首页"}
        </p>
        {!authed ? (
          <p className="mt-2 text-xs text-subtle">未登录访问私密页 → redirect 回公开页</p>
        ) : null}
      </Panel>
    </div>
  );
}

function ValidateDemo() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const err =
    !email.trim()
      ? "必填"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? "邮箱格式不正确"
        : null;
  return (
    <div className="max-w-sm space-y-3">
      <label className="block text-xs text-muted">邮箱</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => setTouched(true)}
        className={cn(
          "h-10 w-full rounded-md border bg-bg px-3 text-sm",
          touched && err ? "border-danger" : "border-border",
        )}
        placeholder="you@example.com"
      />
      {touched && err ? <p className="text-xs text-danger">{err}</p> : null}
      {!err && email ? (
        <p className="text-xs text-primary">看起来不错</p>
      ) : null}
    </div>
  );
}

function PortalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="max-h-24 overflow-hidden rounded-lg border border-border bg-surface-2 p-3">
        <p className="text-xs text-muted mb-2">父级 overflow:hidden 容器</p>
        <Button size="sm" onClick={() => setOpen(true)}>
          打开弹层
        </Button>
        {open ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/70 p-4">
            <div
              className="w-full max-w-sm rounded-xl border border-border bg-surface p-5 shadow-soft"
              role="dialog"
              aria-modal="true"
            >
              <p className="font-display font-semibold text-fg">Portal Modal</p>
              <p className="mt-2 text-sm text-muted">
                逻辑在组件内，DOM 挂在视口层，不被父级裁切。
              </p>
              <Button className="mt-4" size="sm" onClick={() => setOpen(false)}>
                关闭
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EachKeyDemo() {
  const [tab, setTab] = useState<"A" | "B">("A");
  const [keep, setKeep] = useState(true);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={tab === "A" ? "default" : "secondary"} onClick={() => setTab("A")}>
          Tab A
        </Button>
        <Button size="sm" variant={tab === "B" ? "default" : "secondary"} onClick={() => setTab("B")}>
          Tab B
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setKeep((k) => !k)}>
          {keep ? "策略：稳定 key（保留）" : "策略：随机 key（重置）"}
        </Button>
      </div>
      <Panel label={tab === "A" ? "面板 A" : "面板 B"}>
        <TabPanel key={keep ? tab : `${tab}-${Date.now() % 10000}`} label={tab} />
      </Panel>
    </div>
  );
}

function TabPanel({ label }: { label: string }) {
  const [text, setText] = useState("");
  return (
    <div>
      <p className="text-xs text-muted mb-2">面板 {label} 本地状态</p>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="输入一些文字…"
        className="h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
      />
    </div>
  );
}

function ActionDemo() {
  const [show, setShow] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (show) inputRef.current?.focus();
  }, [show]);
  return (
    <div className="space-y-3">
      <Button size="sm" onClick={() => setShow((s) => !s)}>
        {show ? "隐藏面板" : "显示面板（自动 focus）"}
      </Button>
      {show ? (
        <Panel label="use:focus 指令模拟">
          <input
            ref={inputRef}
            className="h-10 w-full rounded-md border border-border bg-bg px-3 text-sm"
            placeholder="挂载时自动聚焦"
          />
          <p className="mt-2 font-mono text-xs text-subtle">
            {`function focus(node) { node.focus(); return { destroy() {} } }`}
          </p>
        </Panel>
      ) : null}
    </div>
  );
}
