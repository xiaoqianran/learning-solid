export type SolidPreset = {
  id: string;
  title: string;
  summary: string;
  mainFile: string;
  files: Record<string, string>;
};

export const SOLID_PRESETS: SolidPreset[] = [
  {
    id: "counter",
    title: "计数器",
    summary: "createSignal 基础",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal } from "solid-js";

export default function App() {
  const [count, setCount] = createSignal(0);
  return (
    <div class="wrap">
      <p class="n">{count()}</p>
      <div class="row">
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
        <button class="ghost" onClick={() => setCount(0)}>重置</button>
      </div>
    </div>
  );
}
`,
    },
  },
  {
    id: "derived",
    title: "派生 Memo",
    summary: "createMemo 合计",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal, createMemo } from "solid-js";

export default function App() {
  const [price, setPrice] = createSignal(100);
  const [qty, setQty] = createSignal(2);
  const total = createMemo(() => price() * qty());
  return (
    <div class="wrap">
      <label>单价 <input type="number" value={price()} onInput={(e) => setPrice(+e.currentTarget.value)} /></label>
      <label>数量 <input type="number" value={qty()} onInput={(e) => setQty(+e.currentTarget.value)} /></label>
      <p class="total">合计 {total()}</p>
    </div>
  );
}
`,
    },
  },
  {
    id: "each",
    title: "For 列表",
    summary: "For 渲染",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal, For } from "solid-js";

export default function App() {
  const [items, setItems] = createSignal(["Solid", "Signal", "For"]);
  const [text, setText] = createSignal("");
  return (
    <div class="wrap">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text().trim()) return;
          setItems((xs) => [...xs, text().trim()]);
          setText("");
        }}
      >
        <input value={text()} onInput={(e) => setText(e.currentTarget.value)} placeholder="添加" />
        <button type="submit">加</button>
      </form>
      <ul>
        <For each={items()}>{(x) => <li>{x}</li>}</For>
      </ul>
    </div>
  );
}
`,
    },
  },
  {
    id: "todo",
    title: "Todo",
    summary: "signal + For + memo",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal, createMemo, For } from "solid-js";

type Todo = { id: number; text: string; done: boolean };

export default function App() {
  const [todos, setTodos] = createSignal<Todo[]>([]);
  const [text, setText] = createSignal("");
  let id = 0;
  const left = createMemo(() => todos().filter((t) => !t.done).length);

  function add(e: Event) {
    e.preventDefault();
    const t = text().trim();
    if (!t) return;
    setTodos((xs) => [...xs, { id: ++id, text: t, done: false }]);
    setText("");
  }

  return (
    <div class="wrap">
      <form onSubmit={add}>
        <input value={text()} onInput={(e) => setText(e.currentTarget.value)} />
        <button type="submit">添加</button>
      </form>
      <p>剩余 {left()}</p>
      <ul>
        <For each={todos()}>
          {(t) => (
            <li>
              <label>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() =>
                    setTodos((xs) =>
                      xs.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)),
                    )
                  }
                />
                {t.text}
              </label>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}
`,
    },
  },
  {
    id: "bind",
    title: "表单受控",
    summary: "value + onInput",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal, createMemo } from "solid-js";

export default function App() {
  const [name, setName] = createSignal("");
  const [agree, setAgree] = createSignal(false);
  const ok = createMemo(() => name().trim().length >= 2 && agree());
  return (
    <div class="wrap">
      <input
        value={name()}
        onInput={(e) => setName(e.currentTarget.value)}
        placeholder="名字 ≥2 字"
      />
      <label>
        <input
          type="checkbox"
          checked={agree()}
          onChange={(e) => setAgree(e.currentTarget.checked)}
        />
        同意条款
      </label>
      <button disabled={!ok()}>提交</button>
      <p class="hint">{ok() ? "可以提交" : "未就绪"}</p>
    </div>
  );
}
`,
    },
  },
  {
    id: "action",
    title: "use: 指令",
    summary: "挂载聚焦",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `function focus(el: HTMLElement) {
  queueMicrotask(() => el.focus());
}

export default function App() {
  return (
    <div class="wrap">
      <input use:focus placeholder="自动聚焦" />
    </div>
  );
}
`,
    },
  },
  {
    id: "props",
    title: "父子组件",
    summary: "props + 回调",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createSignal } from "solid-js";
import Card from "./Card";

export default function App() {
  const [title, setTitle] = createSignal("Hello Solid");
  const [log, setLog] = createSignal("");
  return (
    <div class="wrap">
      <input value={title()} onInput={(e) => setTitle(e.currentTarget.value)} />
      <Card title={title()} onSave={(t) => setLog("saved: " + t)} />
      <p class="log">{log()}</p>
    </div>
  );
}
`,
      "Card.tsx": `export default function Card(props: {
  title: string;
  onSave?: (t: string) => void;
}) {
  return (
    <div class="card">
      <h2>{props.title}</h2>
      <button onClick={() => props.onSave?.(props.title)}>保存</button>
    </div>
  );
}
`,
    },
  },
  {
    id: "store",
    title: "createStore",
    summary: "深层路径更新",
    mainFile: "App.tsx",
    files: {
      "App.tsx": `import { createStore } from "solid-js/store";

export default function App() {
  const [state, setState] = createStore({
    user: { name: "Ada", age: 30 },
  });
  return (
    <div class="wrap">
      <p>
        {state.user.name} · {state.user.age}
      </p>
      <button onClick={() => setState("user", "age", (a) => a + 1)}>+age</button>
      <input
        value={state.user.name}
        onInput={(e) => setState("user", "name", e.currentTarget.value)}
      />
    </div>
  );
}
`,
    },
  },
];

export function getPreset(id: string): SolidPreset {
  return SOLID_PRESETS.find((p) => p.id === id) ?? SOLID_PRESETS[0]!;
}
