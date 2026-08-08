import { useEffect, useMemo, useRef, useState } from "react";
import type { SolidPreset } from "@/data/solid-presets";
import { CodeBlock } from "@/components/CodeBlock";
import { cn } from "@/lib/utils";
import { FileCode2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Dual-pane: Solid source browser + simulated live result (React mirror). */
export function SolidPlayground({ preset }: { preset: SolidPreset }) {
  const files = Object.keys(preset.files);
  const [file, setFile] = useState(preset.mainFile);
  const code = preset.files[file] ?? preset.files[preset.mainFile] ?? "";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
      <div className="flex flex-wrap items-center gap-1 border-b border-border bg-surface-2 px-2 py-2">
        {files.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFile(f)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
              file === f
                ? "bg-primary-soft text-primary"
                : "text-muted hover:bg-surface-3 hover:text-fg",
            )}
          >
            <FileCode2 className="h-3.5 w-3.5 opacity-70" />
            {f}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="min-w-0 border-b border-border lg:border-b-0 lg:border-r">
          <div className="border-b border-border px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-subtle">
              源码 · {file}
            </p>
          </div>
          <div className="max-h-[min(28rem,55vh)] overflow-auto p-0">
            <CodeBlock code={code} lang="tsx" />
          </div>
        </div>
        <div className="min-w-0">
          <div className="border-b border-border px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-subtle">
              预览（行为模拟）
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <LivePreview presetId={preset.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LivePreview({ presetId }: { presetId: string }) {
  const body = useMemo(() => {
    switch (presetId) {
      case "counter":
        return <CounterLive />;
      case "derived":
        return <DerivedLive />;
      case "each":
        return <EachLive />;
      case "todo":
        return <TodoLive />;
      case "bind":
        return <BindLive />;
      case "action":
        return <ActionLive />;
      case "props":
        return <PropsLive />;
      case "store":
        return <StoreLive />;
      default:
        return <CounterLive />;
    }
  }, [presetId]);

  return <div className="min-h-[12rem]">{body}</div>;
}

function CounterLive() {
  const [count, setCount] = useState(0);
  return (
    <div className="space-y-3">
      <p className="font-mono text-3xl font-semibold text-primary">{count}</p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((c) => c + 1)}>
          +1
        </Button>
        <Button size="sm" variant="outline" onClick={() => setCount(0)}>
          重置
        </Button>
      </div>
      <p className="text-xs text-muted">模拟 createSignal · count()</p>
    </div>
  );
}

function DerivedLive() {
  const [price, setPrice] = useState(100);
  const [qty, setQty] = useState(2);
  const total = price * qty;
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm">
        单价
        <input
          type="number"
          className="w-24 rounded-md border border-border bg-bg px-2 py-1 font-mono text-sm"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        数量
        <input
          type="number"
          className="w-24 rounded-md border border-border bg-bg px-2 py-1 font-mono text-sm"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
        />
      </label>
      <p className="text-lg font-semibold text-fg">
        合计 <span className="font-mono text-primary">{total}</span>
      </p>
      <p className="text-xs text-muted">{'模拟 createMemo(() => price() * qty())'}</p>
    </div>
  );
}

function EachLive() {
  const [items, setItems] = useState(["Solid", "Signal", "For"]);
  const [text, setText] = useState("");
  return (
    <div className="space-y-3">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setItems((xs) => [...xs, text.trim()]);
          setText("");
        }}
      >
        <input
          className="min-w-0 flex-1 rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="添加"
        />
        <Button size="sm" type="submit">
          加
        </Button>
      </form>
      <ul className="space-y-1 text-sm">
        {items.map((x, i) => (
          <li
            key={`${x}-${i}`}
            className="rounded-md border border-border bg-surface-2 px-2.5 py-1.5"
          >
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TodoLive() {
  const [todos, setTodos] = useState<
    { id: number; text: string; done: boolean }[]
  >([
    { id: 1, text: "学 Signal", done: true },
    { id: 2, text: "写 For", done: false },
  ]);
  const [text, setText] = useState("");
  const left = todos.filter((t) => !t.done).length;
  return (
    <div className="space-y-3">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setTodos((xs) => [
            ...xs,
            { id: Date.now(), text: text.trim(), done: false },
          ]);
          setText("");
        }}
      >
        <input
          className="min-w-0 flex-1 rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button size="sm" type="submit">
          添加
        </Button>
      </form>
      <p className="text-xs text-muted">剩余 {left}</p>
      <ul className="space-y-1.5">
        {todos.map((t) => (
          <li key={t.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={t.done}
              onChange={() =>
                setTodos((xs) =>
                  xs.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)),
                )
              }
            />
            <span className={t.done ? "text-muted line-through" : ""}>
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BindLive() {
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const ok = name.trim().length >= 2 && agree;
  return (
    <div className="space-y-3">
      <input
        className="w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="名字 ≥2 字"
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />
        同意条款
      </label>
      <Button size="sm" disabled={!ok}>
        提交
      </Button>
      <p className="text-xs text-muted">{ok ? "可以提交" : "未就绪"}</p>
    </div>
  );
}

function ActionLive() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div className="space-y-2">
      <input
        ref={ref}
        className="w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
        placeholder="自动聚焦（use:focus）"
      />
      <p className="text-xs text-muted">模拟 use:directive 挂载时 focus</p>
    </div>
  );
}

function PropsLive() {
  const [title, setTitle] = useState("Hello Solid");
  const [log, setLog] = useState("");
  return (
    <div className="space-y-3">
      <input
        className="w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="rounded-lg border border-border bg-surface-2 p-3">
        <h3 className="font-display font-semibold text-fg">{title}</h3>
        <Button
          size="sm"
          className="mt-2"
          onClick={() => setLog("saved: " + title)}
        >
          保存
        </Button>
      </div>
      <p className="font-mono text-xs text-primary">{log || " "}</p>
    </div>
  );
}

function StoreLive() {
  const [name, setName] = useState("Ada");
  const [age, setAge] = useState(30);
  return (
    <div className="space-y-3">
      <p className="text-sm text-fg">
        {name} · <span className="font-mono text-primary">{age}</span>
      </p>
      <Button size="sm" onClick={() => setAge((a) => a + 1)}>
        +age
      </Button>
      <input
        className="w-full rounded-md border border-border bg-bg px-2 py-1.5 text-sm"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p className="text-xs text-muted">模拟 createStore 路径更新</p>
    </div>
  );
}
