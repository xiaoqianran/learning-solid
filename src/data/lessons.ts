export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export type DemoKind =
  | "counter"
  | "template"
  | "state-reactive"
  | "derived"
  | "list"
  | "events"
  | "form"
  | "component"
  | "lifecycle"
  | "todo"
  | "router"
  | "store"
  | "challenge"
  | "snippets"
  | "context"
  | "async"
  | "guard"
  | "validate"
  | "portal"
  | "each-key"
  | "action";

export type LessonBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "code"; title?: string; lang?: string; code: string }
  | { type: "tip"; body: string }
  | { type: "demo"; kind: DemoKind; title: string; hint?: string }
  | { type: "quiz"; questions: QuizQuestion[] };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  level: "入门" | "进阶" | "实战";
  track: "基础" | "进阶" | "全栈准备" | "全栈实训" | "工程化" | "进阶模式";
  minutes: number;
  blocks: LessonBlock[];
};

export const LESSONS: Lesson[] = [
  {
    slug: "intro",
    title: "Solid 是什么",
    summary: "细粒度响应式 UI 库，没有 Virtual DOM。",
    level: "入门",
    track: "基础",
    minutes: 6,
    blocks: [
      {
        type: "text",
        title: "一句话",
        body: "SolidJS 是声明式 JavaScript UI 库：组件只执行一次，真正驱动更新的是 createSignal / createMemo / createEffect 等细粒度响应式原语。它用 JSX，但运行时模型更接近 Knockout / Svelte，而不是 React 的「整树 re-render」。",
      },
      {
        type: "text",
        title: "和 React / Vue 差在哪",
        body: "React：函数组件每次更新会重新执行，靠 VDOM diff。Vue：模板 + 响应式对象，组件级粒度。Solid：组件函数只跑一遍，JSX 表达式被编译成精确订阅；改 signal 只更新依赖它的 DOM 节点。",
      },
      {
        type: "tip",
        body: "本站用交互 Demo 帮你建立心智；真正落地请用 npm create solid@latest 或 SolidStart 脚手架开项目。",
      },
      {
        type: "code",
        title: "对应源码 · 计数器",
        lang: "tsx",
        code: `import { createSignal } from "solid-js";

export default function Counter() {
  const [count, setCount] = createSignal(0);
  return (
    <>
      <p>点了 {count()} 次</p>
      <button onClick={() => setCount(count() + 1)}>+1</button>
      <button onClick={() => setCount(0)}>重置</button>
    </>
  );
}`,
      },
      { type: "demo", kind: "counter", title: "动手：计数器" },
      {
        type: "quiz",
        questions: [
          {
            id: "i1",
            question: "Solid 核心特点？",
            options: ["强制 Virtual DOM", "细粒度响应式，组件只执行一次", "仅 Options API", "jQuery 封装"],
            answer: 1,
            explain: "Signal 驱动精确更新。",
          },
          {
            id: "i2",
            question: "读取 signal 的方式？",
            options: ["count", "count()", "count.value", "count.get()"],
            answer: 1,
            explain: "signal 是函数：count() 读取，setCount 写入。",
          },
        ],
      },
    ],
  },
  {
    slug: "template",
    title: "JSX 模板",
    summary: "JSX 表达式、属性绑定与条件。",
    level: "入门",
    track: "基础",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "JSX 就是视图",
        body: "Solid 使用 JSX：花括号里放表达式。class 写 class（或 classList），style 可对象。条件优先用 <Show when={…}>，列表用 <For>，避免在 JSX 里手写 array.map 失去细粒度更新（map 也能用，但 For 更推荐）。",
      },
      {
        type: "code",
        title: "对应源码 · 插值与 classList",
        lang: "tsx",
        code: `import { createSignal, Show } from "solid-js";

export default function Hello() {
  const [msg, setMsg] = createSignal("你好，Solid");
  const [on, setOn] = createSignal(true);
  return (
    <div>
      <p>{msg()}</p>
      <p classList={{ active: on() }}>{on() ? "active" : "off"}</p>
      <Show when={on()}>
        <span>可见块</span>
      </Show>
      <button onClick={() => setOn(!on())}>切换</button>
    </div>
  );
}`,
      },
      { type: "demo", kind: "template", title: "动手：模板绑定" },
      {
        type: "quiz",
        questions: [
          {
            id: "t1",
            question: "Solid 里读 signal？",
            options: ["count", "count()", "count.value", "*count"],
            answer: 1,
            explain: "必须调用 count()。",
          },
          {
            id: "t2",
            question: "条件渲染首选？",
            options: ["v-if", "<Show>", "ngIf", "*if"],
            answer: 1,
            explain: "Show 组件。",
          },
        ],
      },
    ],
  },
  {
    slug: "reactivity",
    title: "createSignal 响应式",
    summary: "信号是响应式的最小单元。",
    level: "入门",
    track: "基础",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "Signal 心智",
        body: "createSignal(initial) 返回 [getter, setter]。getter 在「追踪作用域」（JSX、createMemo、createEffect）里被调用时建立订阅；setter 写入时通知依赖。对象更新常用 setState(prev => …) 函数式写法。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createSignal } from "solid-js";

const [user, setUser] = createSignal({ name: "Ada", age: 30 });

// 不可变更新
setUser((u) => ({ ...u, age: u.age + 1 }));

// 读取
console.log(user().name);`,
      },
      { type: "demo", kind: "state-reactive", title: "动手：Signal 读写" },
      {
        type: "tip",
        body: "解构丢失响应：const { name } = user() 得到的是普通值。要在 JSX 里保持响应，写 user().name 或拆成多个 signal / 用 store。",
      },
      {
        type: "quiz",
        questions: [
          {
            id: "r1",
            question: "signal 更新后谁重跑？",
            options: ["整个 App 函数", "订阅了该 signal 的计算/DOM", "所有组件", "只有 onMount"],
            answer: 1,
            explain: "细粒度订阅。",
          },
          {
            id: "r2",
            question: "推荐更新方式？",
            options: ["直接改 user().age++", "setUser(prev => …)", "forceUpdate()", "this.setState"],
            answer: 1,
            explain: "通过 setter，常用函数式更新。",
          },
        ],
      },
    ],
  },
  {
    slug: "derived",
    title: "createMemo 派生",
    summary: "缓存派生值，自动追踪依赖。",
    level: "入门",
    track: "基础",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "Memo",
        body: "createMemo(() => expensive(a(), b())) 在依赖变化时重算，并缓存结果。读 memo 也是 memo()。比在 JSX 里每次写复杂表达式更清晰，也避免重复计算。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createSignal, createMemo } from "solid-js";

const [price, setPrice] = createSignal(100);
const [qty, setQty] = createSignal(2);
const total = createMemo(() => price() * qty());
// JSX: {total()}`,
      },
      { type: "demo", kind: "derived", title: "动手：派生合计" },
      {
        type: "quiz",
        questions: [
          {
            id: "d1",
            question: "createMemo 何时重算？",
            options: ["每帧", "依赖 signal 变化时", "路由变化时", "永不"],
            answer: 1,
            explain: "依赖追踪。",
          },
          {
            id: "d2",
            question: "读取 memo？",
            options: ["total", "total()", "total.value", "get(total)"],
            answer: 1,
            explain: "与 signal 一样是函数。",
          },
        ],
      },
    ],
  },
  {
    slug: "list-render",
    title: "列表 <For>",
    summary: "高效列表渲染与 key。",
    level: "入门",
    track: "基础",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "For 与 Index",
        body: "<For each={list()}>{(item) => <li>{item.name}</li>}</For> 按引用/key 复用节点。<Index each={…}> 按索引绑定，适合原始值数组原地改。优先稳定业务 id，不要用随机 key。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createSignal, For } from "solid-js";

const [todos, setTodos] = createSignal([
  { id: 1, text: "学 Signal" },
  { id: 2, text: "写 For" },
]);

<For each={todos()}>
  {(t) => <li>{t.text}</li>}
</For>`,
      },
      { type: "demo", kind: "list", title: "动手：列表增删" },
      {
        type: "quiz",
        questions: [
          {
            id: "l1",
            question: "Solid 列表首选？",
            options: ["v-for", "<For>", "*ngFor", "array.forEach 写 DOM"],
            answer: 1,
            explain: "For 控制流组件。",
          },
          {
            id: "l2",
            question: "列表身份优先？",
            options: ["每次 Math.random()", "稳定业务 id", "永远用 index 且改顺序", "不要 key"],
            answer: 1,
            explain: "稳定 id 保证正确复用。",
          },
        ],
      },
    ],
  },
  {
    slug: "events",
    title: "事件处理",
    summary: "onClick、委托与参数。",
    level: "入门",
    track: "基础",
    minutes: 7,
    blocks: [
      {
        type: "text",
        title: "事件",
        body: "Solid 用 onClick、onInput 等（大小写敏感的 React 风格）。也可以 on:click 小写委托形式。传参用箭头：onClick={() => add(id)}。preventDefault 在 handler 里调用。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `function onSubmit(e: Event) {
  e.preventDefault();
  console.log("submit");
}

<button onClick={() => setCount((c) => c + 1)}>+1</button>
<form onSubmit={onSubmit}>…</form>`,
      },
      { type: "demo", kind: "events", title: "动手：事件" },
      {
        type: "quiz",
        questions: [
          {
            id: "e1",
            question: "点击处理器常见写法？",
            options: ["@click", "onClick={fn}", "v-on:click", "(click)"],
            answer: 1,
            explain: "JSX onClick。",
          },
          {
            id: "e2",
            question: "带参调用？",
            options: ["onClick={add(id)} 立即执行", "onClick={() => add(id)}", "onClick=add id", "不可传参"],
            answer: 1,
            explain: "包一层箭头，避免渲染时执行。",
          },
        ],
      },
    ],
  },
  {
    slug: "forms",
    title: "表单与双向",
    summary: "受控输入与 onInput。",
    level: "入门",
    track: "基础",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "受控模式",
        body: "value={text()} + onInput={(e) => setText(e.currentTarget.value)} 是常见受控写法。checkbox 用 checked + onChange。复杂表单可抽 custom hook / store。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `const [name, setName] = createSignal("");
const [ok, setOk] = createSignal(false);

<input
  value={name()}
  onInput={(e) => setName(e.currentTarget.value)}
/>
<label>
  <input
    type="checkbox"
    checked={ok()}
    onChange={(e) => setOk(e.currentTarget.checked)}
  />
  同意
</label>`,
      },
      { type: "demo", kind: "form", title: "动手：表单" },
      {
        type: "quiz",
        questions: [
          {
            id: "f1",
            question: "文本受控更新事件？",
            options: ["onInput / onChange", "v-model", "bind:value", "ngModel"],
            answer: 0,
            explain: "标准 DOM 事件 + signal。",
          },
          {
            id: "f2",
            question: "value 绑定？",
            options: ["value={name}", "value={name()}", "value=name()", ":value=name"],
            answer: 1,
            explain: "读 signal 要调用。",
          },
        ],
      },
    ],
  },
  {
    slug: "components",
    title: "组件基础",
    summary: "函数组件与组合。",
    level: "入门",
    track: "基础",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "组件 = 函数",
        body: "export default function Card(props) { … }。组件体只执行一次：在顶层创建 signal/memo/effect，返回 JSX。不要在组件顶层写会在「每次更新」时期望重跑的逻辑——更新靠响应式原语。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `function Badge(props: { label: string }) {
  return <span class="badge">{props.label}</span>;
}

export default function App() {
  return <Badge label="Solid" />;
}`,
      },
      { type: "demo", kind: "component", title: "动手：拆分组件" },
      {
        type: "quiz",
        questions: [
          {
            id: "c1",
            question: "Solid 组件函数默认？",
            options: ["每次 signal 变都整函数重跑", "只执行一次", "仅 SSR 执行", "必须 class"],
            answer: 1,
            explain: "一次创建，响应式驱动更新。",
          },
          {
            id: "c2",
            question: "props 更新？",
            options: ["解构后永远不变", "props 是响应式代理，读 props.x 保持追踪", "必须 useState", "不可变且无更新"],
            answer: 1,
            explain: "不要过早解构破坏追踪（或用 splitProps）。",
          },
        ],
      },
    ],
  },
  {
    slug: "props-events",
    title: "Props 与回调",
    summary: "mergeProps、splitProps、子→父。",
    level: "入门",
    track: "基础",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "API",
        body: "子→父用回调 props：onSave={(v) => …}。默认值用 mergeProps({ size: 'md' }, props)。拆分用 splitProps(props, ['class'])。children 可以是 JSX 或函数（用于保持响应）。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { mergeProps, splitProps } from "solid-js";

function Button(props: { size?: string; onClick?: () => void; children?: any }) {
  const p = mergeProps({ size: "md" }, props);
  const [local, rest] = splitProps(p, ["size", "children"]);
  return (
    <button class={\`btn-\${local.size}\`} {...rest}>
      {local.children}
    </button>
  );
}`,
      },
      { type: "demo", kind: "component", title: "动手：回调通信" },
      {
        type: "quiz",
        questions: [
          {
            id: "p1",
            question: "默认 props？",
            options: ["defaultProps 静态", "mergeProps", "PropTypes", "defineProps"],
            answer: 1,
            explain: "mergeProps 保持响应。",
          },
          {
            id: "p2",
            question: "子通知父？",
            options: ["emit('save')", "回调 prop", "$emit", "EventEmitter 必须"],
            answer: 1,
            explain: "onSave 一类回调。",
          },
        ],
      },
    ],
  },
  {
    slug: "lifecycle",
    title: "生命周期",
    summary: "onMount、onCleanup、createEffect。",
    level: "入门",
    track: "基础",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "钩子",
        body: "onMount(fn) 在连上 DOM 后跑（SSR 安全边界）。onCleanup(fn) 在作用域销毁时清理。createEffect(fn) 追踪依赖并在变化时重跑，内部也可 return cleanup 或调 onCleanup。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { onMount, onCleanup, createEffect } from "solid-js";

onMount(() => {
  const id = setInterval(() => console.log("tick"), 1000);
  onCleanup(() => clearInterval(id));
});

createEffect(() => {
  console.log("count =", count());
});`,
      },
      { type: "demo", kind: "lifecycle", title: "动手：挂载与清理" },
      {
        type: "quiz",
        questions: [
          {
            id: "lc1",
            question: "DOM 就绪后跑一次？",
            options: ["onMount", "useEffect 无依赖等价？", "ngOnInit", "created"],
            answer: 0,
            explain: "onMount。",
          },
          {
            id: "lc2",
            question: "清理定时器？",
            options: ["不管", "onCleanup", "finally 自动", "window.unload 必须"],
            answer: 1,
            explain: "onCleanup 防泄漏。",
          },
        ],
      },
    ],
  },
  {
    slug: "signals-practice",
    title: "Signal 实战小练习",
    summary: "计数 + 列表综合。",
    level: "入门",
    track: "基础",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "综合",
        body: "用 signal 管理计数与待办，memo 出未完成数。这是后面 Todo 与工坊的基础肌肉记忆。",
      },
      { type: "demo", kind: "todo", title: "动手：迷你 Todo" },
      {
        type: "quiz",
        questions: [
          {
            id: "sp1",
            question: "未完成数适合？",
            options: ["另一个手写 DOM", "createMemo", "localStorage 同步算", "class 字段"],
            answer: 1,
            explain: "派生用 memo。",
          },
          {
            id: "sp2",
            question: "列表删除应？",
            options: ["直接 splice 原数组且无 setter", "setList(list().filter(...))", "location.reload", "innerHTML=''"],
            answer: 1,
            explain: "通过 setter 换新数组。",
          },
        ],
      },
    ],
  },
  {
    slug: "router",
    title: "路由 @solidjs/router",
    summary: "声明式路由与导航。",
    level: "进阶",
    track: "进阶",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "Router",
        body: "@solidjs/router 提供 Router、Route、A、useNavigate、useParams。SolidStart 在文件系统路由上封装了同一套概念。懒加载路由用 lazy(() => import(...))。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { Router, Route, A } from "@solidjs/router";

export default function App() {
  return (
    <Router>
      <nav>
        <A href="/">首页</A>
        <A href="/about">关于</A>
      </nav>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
    </Router>
  );
}`,
      },
      { type: "demo", kind: "router", title: "动手：迷你路由" },
      {
        type: "quiz",
        questions: [
          {
            id: "rt1",
            question: "Solid 官方路由包？",
            options: ["react-router", "@solidjs/router", "vue-router", "express"],
            answer: 1,
            explain: "@solidjs/router。",
          },
          {
            id: "rt2",
            question: "声明式链接？",
            options: ["<a href> 硬刷足够", "<A href>", "<Link to> 仅 React", "<NavLink> 必须"],
            answer: 1,
            explain: "A 组件做客户端导航。",
          },
        ],
      },
    ],
  },
  {
    slug: "stores",
    title: "createStore",
    summary: "深层响应式对象 store。",
    level: "进阶",
    track: "进阶",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "Store",
        body: "createStore 适合嵌套对象/数组：读 store.user.name 自动追踪路径；写用 setStore('user', 'name', 'Ada') 或 setStore('list', (l) => […l, item])。比一堆 signal 更适合表单与复杂状态。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createStore } from "solid-js/store";

const [state, setState] = createStore({
  user: { name: "Ada", age: 30 },
  todos: [] as { id: number; text: string }[],
});

setState("user", "age", (a) => a + 1);
setState("todos", (t) => [...t, { id: 1, text: "hi" }]);`,
      },
      { type: "demo", kind: "store", title: "动手：Store" },
      {
        type: "quiz",
        questions: [
          {
            id: "st1",
            question: "深层对象状态首选？",
            options: ["单个巨大 signal 整对象替换 only", "createStore", "redux 必须", "全局 var"],
            answer: 1,
            explain: "store 路径更新。",
          },
          {
            id: "st2",
            question: "读取 store 字段？",
            options: ["state.user.name 在 JSX 中可追踪", "必须 state().user", "getState()", "不可追踪"],
            answer: 0,
            explain: "store 代理属性可读。",
          },
        ],
      },
    ],
  },
  {
    slug: "pitfalls",
    title: "常见坑",
    summary: "解构、异步、包装组件。",
    level: "进阶",
    track: "进阶",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "高频踩坑",
        body: "1) 解构 props/store 丢失追踪。2) 在异步回调里读 signal 无自动追踪——用 createEffect 或显式依赖。3) 条件里创建 signal 破坏规则——signal 建在组件顶层。4) 把 JSX 当「每次重渲染函数」写 React 习惯。",
      },
      { type: "demo", kind: "challenge", title: "找茬：修响应" },
      {
        type: "quiz",
        questions: [
          {
            id: "pf1",
            question: "const { x } = props 风险？",
            options: ["更快", "可能丢失后续更新追踪", "语法错误", "自动 memo"],
            answer: 1,
            explain: "过早读快照。",
          },
          {
            id: "pf2",
            question: "signal 应创建在？",
            options: ["if 分支里随机", "组件顶层稳定位置", "map 回调每次", "CSS 里"],
            answer: 1,
            explain: "稳定拓扑。",
          },
        ],
      },
    ],
  },
  {
    slug: "project",
    title: "从零搭项目",
    summary: "Vite + Solid 脚手架。",
    level: "进阶",
    track: "进阶",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "脚手架",
        body: "npm create vite@latest my-app -- --template solid-ts 或 npm create solid@latest。SolidStart 用 npm create solid@latest 选 start 模板，自带路由与 SSR 选项。",
      },
      {
        type: "code",
        title: "入口",
        lang: "tsx",
        code: `/* index.tsx */
import { render } from "solid-js/web";
import App from "./App";

render(() => <App />, document.getElementById("root")!);`,
      },
      { type: "demo", kind: "challenge", title: "对照：结构清单" },
      {
        type: "quiz",
        questions: [
          {
            id: "pj1",
            question: "挂载 API？",
            options: ["ReactDOM.createRoot", "render(() => <App />, el)", "createApp(App).mount", "new Vue"],
            answer: 1,
            explain: "solid-js/web 的 render。",
          },
          {
            id: "pj2",
            question: "官方全栈框架？",
            options: ["Next.js", "SolidStart", "Nuxt", "Remix only"],
            answer: 1,
            explain: "SolidStart。",
          },
        ],
      },
    ],
  },
  {
    slug: "children",
    title: "children 与组合",
    summary: "插槽式组合与 children()。",
    level: "进阶",
    track: "全栈准备",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "children 助手",
        body: "props.children 可能是值或函数。用 children(() => props.children) 得到访问器，在 JSX 写 resolved() 保持细粒度。这是 Solid 版「插槽」组合模式。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { children, type JSX } from "solid-js";

function Card(props: { title: string; children?: JSX.Element }) {
  const c = children(() => props.children);
  return (
    <section>
      <h2>{props.title}</h2>
      <div>{c()}</div>
    </section>
  );
}`,
      },
      { type: "demo", kind: "snippets", title: "动手：组合插槽" },
      {
        type: "quiz",
        questions: [
          {
            id: "ch1",
            question: "安全读取 children？",
            options: ["直接 props.children 解构一次", "children(() => props.children)", "slot 语法", "ng-content"],
            answer: 1,
            explain: "children() 助手。",
          },
          {
            id: "ch2",
            question: "组合 UI 主要靠？",
            options: ["继承 class 组件", "children / 回调 props", "全局事件总线 only", "iframe"],
            answer: 1,
            explain: "组合优于继承。",
          },
        ],
      },
    ],
  },
  {
    slug: "context",
    title: "Context",
    summary: "createContext / useContext。",
    level: "进阶",
    track: "全栈准备",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "依赖注入",
        body: "createContext + Provider 跨层传主题、auth、i18n。子组件 useContext(Ctx)。默认值可放 createContext(default)。避免 prop drilling。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createContext, useContext, type ParentProps } from "solid-js";

const ThemeCtx = createContext<"light" | "dark">("light");

export function ThemeProvider(props: ParentProps & { value: "light" | "dark" }) {
  return <ThemeCtx.Provider value={props.value}>{props.children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}`,
      },
      { type: "demo", kind: "context", title: "动手：主题 Context" },
      {
        type: "quiz",
        questions: [
          {
            id: "cx1",
            question: "跨层状态？",
            options: ["只能 props 层层传", "Context", "必须 Redux", "cookie only"],
            answer: 1,
            explain: "createContext。",
          },
          {
            id: "cx2",
            question: "读取？",
            options: ["useContext(Ctx)", "inject(Ctx)", "provide/inject 仅 Vue", "getContext 同步全局"],
            answer: 0,
            explain: "useContext。",
          },
        ],
      },
    ],
  },
  {
    slug: "async-data",
    title: "createResource",
    summary: "异步资源与 loading 态。",
    level: "进阶",
    track: "全栈准备",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "Resource",
        body: "createResource(source, fetcher) 把 Promise 变成响应式：data()、data.loading、data.error、refetch。配合 <Suspense>、<Show> 做加载 UI。SolidStart 的 query / load 建立在相似概念上。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { createResource, createSignal, Show } from "solid-js";

const [id, setId] = createSignal(1);
const [user] = createResource(id, async (id) => {
  const r = await fetch(\`/api/users/\${id}\`);
  return r.json();
});

<Show when={!user.loading} fallback={<p>加载中…</p>}>
  <p>{user()?.name}</p>
</Show>`,
      },
      { type: "demo", kind: "async", title: "动手：异步加载" },
      {
        type: "quiz",
        questions: [
          {
            id: "as1",
            question: "异步数据原语？",
            options: ["useEffect+useState only", "createResource", "v-lazy", "Ajax 全局"],
            answer: 1,
            explain: "createResource。",
          },
          {
            id: "as2",
            question: "loading ？",
            options: ["user.loading", "user().loading", "isLoading 全局", "没有"],
            answer: 0,
            explain: "resource 上的 loading 属性。",
          },
        ],
      },
    ],
  },
  {
    slug: "route-guards",
    title: "路由守卫",
    summary: "登录拦截与重定向。",
    level: "进阶",
    track: "全栈准备",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "守卫模式",
        body: "在布局路由里读 auth store，未登录 <Navigate href=\"/login\" />。SolidStart 可在服务端 load 里校验 cookie 并 redirect。客户端用 useNavigate 做命令式跳转。",
      },
      { type: "demo", kind: "guard", title: "动手：守卫" },
      {
        type: "quiz",
        questions: [
          {
            id: "gd1",
            question: "未登录跳转？",
            options: ["忽略", "Navigate / navigate", "alert 然后不管", "window 必关"],
            answer: 1,
            explain: "重定向到登录。",
          },
          {
            id: "gd2",
            question: "鉴权状态放？",
            options: ["随机 DOM", "signal/store + 可选 cookie 会话", "仅 localStorage 无校验", "URL 明文密码"],
            answer: 1,
            explain: "响应式会话。",
          },
        ],
      },
    ],
  },
  {
    slug: "form-validate",
    title: "表单校验",
    summary: "同步规则与错误展示。",
    level: "进阶",
    track: "全栈准备",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "校验",
        body: "memo 出 errors 对象；提交前检查。可接 zod 等 schema。Solid 无内置 Formik，社区有 solid-form-handler 等，原理仍是 signal + 校验函数。",
      },
      { type: "demo", kind: "validate", title: "动手：校验" },
      {
        type: "quiz",
        questions: [
          {
            id: "fv1",
            question: "错误信息适合？",
            options: ["createMemo 派生", "写死在 CSS", "只能服务端", "alert only"],
            answer: 0,
            explain: "派生 errors。",
          },
          {
            id: "fv2",
            question: "提交前？",
            options: ["直接 fetch", "校验通过再提交", "不管", "刷新页面"],
            answer: 1,
            explain: "先本地校验。",
          },
        ],
      },
    ],
  },
  {
    slug: "rest-api",
    title: "REST 与 CRUD",
    summary: "列表增删改对接 API。",
    level: "实战",
    track: "全栈实训",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "模式",
        body: "GET 列表用 createResource；POST/PATCH/DELETE 后 refetch 或乐观更新 store。统一 API client（baseURL、JSON、错误码）。工坊里可练完整 CRUD。",
      },
      { type: "demo", kind: "todo", title: "对照：本地 CRUD" },
      {
        type: "quiz",
        questions: [
          {
            id: "rs1",
            question: "创建资源 HTTP？",
            options: ["GET", "POST", "HEAD", "OPTIONS only"],
            answer: 1,
            explain: "POST 创建。",
          },
          {
            id: "rs2",
            question: "改完列表？",
            options: ["永远整页刷新", "refetch 或本地更新", "不管 UI", "关浏览器"],
            answer: 1,
            explain: "保持 UI 同步。",
          },
        ],
      },
    ],
  },
  {
    slug: "auth-token",
    title: "Token 会话",
    summary: "登录态、401、刷新。",
    level: "实战",
    track: "全栈实训",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "会话",
        body: "登录返回 token / Set-Cookie；请求带 Authorization。401 时清会话并跳登录。优先 HttpOnly Cookie；若用 localStorage 注意 XSS。工坊账号可走通一遍。",
      },
      { type: "demo", kind: "guard", title: "动手：登录态" },
      {
        type: "quiz",
        questions: [
          {
            id: "au1",
            question: "401 通常表示？",
            options: ["成功", "未认证/令牌失效", "永久删除", "缓存命中"],
            answer: 1,
            explain: "未授权。",
          },
          {
            id: "au2",
            question: "Token 更安全存放？",
            options: ["URL 查询串", "HttpOnly Cookie（配合 CSRF 策略）", "明文写进 README", "console.log"],
            answer: 1,
            explain: "降低 XSS 偷 token 风险。",
          },
        ],
      },
    ],
  },
  {
    slug: "solidstart-map",
    title: "SolidStart 地图",
    summary: "文件系统路由、SSR、server$ 。",
    level: "实战",
    track: "全栈实训",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "SolidStart",
        body: "SolidStart = Solid + 路由 + 部署适配 + 可选 SSR。routes/ 文件系统路由；server$ / 'use server' 服务端函数；入口 hydration。类比 Next/Nuxt/SvelteKit，但响应式仍是 Solid 细粒度模型。",
      },
      {
        type: "tip",
        body: "学完本站路径后，用官方文档走一遍 create solid + SolidStart 模板，比只看概念更牢。",
      },
      { type: "demo", kind: "router", title: "对照：路由心智" },
      {
        type: "quiz",
        questions: [
          {
            id: "ss1",
            question: "Solid 全栈框架？",
            options: ["SolidStart", "Create React App", "Vue CLI", "Webpack Dev Server"],
            answer: 0,
            explain: "SolidStart。",
          },
          {
            id: "ss2",
            question: "server$ 用途？",
            options: ["仅 CSS", "服务端函数边界", "数据库本身", "域名解析"],
            answer: 1,
            explain: "RPC 式服务端调用。",
          },
        ],
      },
    ],
  },
  {
    slug: "capstone",
    title: "毕业作品清单",
    summary: "做一个完整小项目。",
    level: "实战",
    track: "全栈实训",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "建议题目",
        body: "笔记 App / 看板 / 个人书签：登录（可 mock）+ CRUD + 路由 + 校验 + 部署。要求：signal/store 分层、For 列表、Resource 拉数、错误与空态。",
      },
      { type: "demo", kind: "challenge", title: "对照：完成度自检" },
      {
        type: "quiz",
        questions: [
          {
            id: "cp1",
            question: "毕业作品最少应有？",
            options: ["只有静态 HTML", "路由+状态+CRUD 闭环", "仅 README", "只有 PPT"],
            answer: 1,
            explain: "可演示闭环。",
          },
          {
            id: "cp2",
            question: "空态/错误态？",
            options: ["可忽略", "应设计", "只 alert", "白屏即特色"],
            answer: 1,
            explain: "完整产品体验。",
          },
        ],
      },
    ],
  },
  {
    slug: "solid-ts",
    title: "Solid + TypeScript",
    summary: "组件 props 与 JSX 类型。",
    level: "进阶",
    track: "工程化",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "类型",
        body: "props 用 interface；JSX.Element；Component<T>；Event 用当前目标 e.currentTarget。createSignal<T>() 显式泛型。store 用 createStore<T>()。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import type { Component, JSX } from "solid-js";

type Props = {
  title: string;
  onSave?: (v: string) => void;
  children?: JSX.Element;
};

const Panel: Component<Props> = (props) => {
  return <section>{props.title}{props.children}</section>;
};`,
      },
      { type: "demo", kind: "component", title: "对照：类型化组件" },
      {
        type: "quiz",
        questions: [
          {
            id: "ts1",
            question: "组件 props 类型？",
            options: ["any 即可", "interface / type", "PropTypes only", "JSON Schema 必须"],
            answer: 1,
            explain: "TS 接口。",
          },
          {
            id: "ts2",
            question: "signal 泛型？",
            options: ["createSignal<number>(0)", "createSignal number", "Signal.of", "ref<number>"],
            answer: 0,
            explain: "泛型参数。",
          },
        ],
      },
    ],
  },
  {
    slug: "api-client",
    title: "API Client",
    summary: "封装 fetch 与错误。",
    level: "进阶",
    track: "工程化",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "封装",
        body: "统一 baseURL、headers、JSON parse、业务 code、401 拦截。可返回 Result 类型而不是到处 try/catch。配合 createResource 的 fetcher。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "ts",
        code: `export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(\`/api\${path}\`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (res.status === 401) throw new Error("UNAUTHORIZED");
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}`,
      },
      { type: "demo", kind: "async", title: "对照：请求态" },
      {
        type: "quiz",
        questions: [
          {
            id: "ac1",
            question: "封装 client 好处？",
            options: ["更多重复代码", "统一错误与鉴权", "更慢", "不能用 TS"],
            answer: 1,
            explain: "横切能力集中。",
          },
          {
            id: "ac2",
            question: "401 处理？",
            options: ["假装 200", "抛错/清会话/跳登录", "忽略", "重试无限"],
            answer: 1,
            explain: "会话失效路径。",
          },
        ],
      },
    ],
  },
  {
    slug: "testing-solid",
    title: "测试入门",
    summary: "@solidjs/testing-library。",
    level: "进阶",
    track: "工程化",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "测试",
        body: "Vitest + @solidjs/testing-library：render(() => <Comp />)、screen.getByText、fireEvent.click。测行为不测实现细节。异步用 findBy*。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { render, screen, fireEvent } from "@solidjs/testing-library";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

it("increments", async () => {
  render(() => <Counter />);
  fireEvent.click(screen.getByText("+1"));
  expect(screen.getByText(/点了 1/)).toBeTruthy();
});`,
      },
      { type: "demo", kind: "counter", title: "对照：可测计数器" },
      {
        type: "quiz",
        questions: [
          {
            id: "te1",
            question: "Solid 测试库？",
            options: ["@testing-library/react 直接", "@solidjs/testing-library", "enzyme", "无方案"],
            answer: 1,
            explain: "官方配套。",
          },
          {
            id: "te2",
            question: "优先断言？",
            options: ["私有变量", "用户可见行为", "fiber 内部", "打包 hash"],
            answer: 1,
            explain: "行为测试。",
          },
        ],
      },
    ],
  },
  {
    slug: "deploy-prod",
    title: "生产部署",
    summary: "构建、环境变量、托管。",
    level: "进阶",
    track: "工程化",
    minutes: 7,
    blocks: [
      {
        type: "text",
        title: "上线",
        body: "vite build 出静态或 SSR 产物。环境变量用 import.meta.env.VITE_*。SolidStart 按适配器部署到 Vercel/Netlify/Node。开启 sourcemap 策略与 CSP。",
      },
      { type: "demo", kind: "challenge", title: "对照：上线检查单" },
      {
        type: "quiz",
        questions: [
          {
            id: "dp1",
            question: "前端公开 env 前缀常见？",
            options: ["VITE_ / 构建注入", "任意服务器私钥", "root 密码", "SSH key"],
            answer: 0,
            explain: "只有公开配置进前端包。",
          },
          {
            id: "dp2",
            question: "构建命令常见？",
            options: ["npm run dev", "npm run build", "npm start only", "npx serve src"],
            answer: 1,
            explain: "生产构建。",
          },
        ],
      },
    ],
  },
  {
    slug: "portal",
    title: "Portal",
    summary: "传送门挂到 body。",
    level: "进阶",
    track: "进阶模式",
    minutes: 6,
    blocks: [
      {
        type: "text",
        title: "Portal",
        body: "<Portal> 把子树挂到 document.body（或指定 mount），用于 Modal、Toast，避免 overflow/z-index 陷阱。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `import { Portal, Show } from "solid-js/web";

<Show when={open()}>
  <Portal>
    <div class="modal">对话框</div>
  </Portal>
</Show>`,
      },
      { type: "demo", kind: "portal", title: "动手：Portal" },
      {
        type: "quiz",
        questions: [
          {
            id: "po1",
            question: "Modal 常用？",
            options: ["Portal", "iframe", "position:static only", "alert"],
            answer: 0,
            explain: "Portal 挂 body。",
          },
          {
            id: "po2",
            question: "Portal 解决？",
            options: ["打包体积", "层叠/裁剪问题", "DNS", "SEO 必过"],
            answer: 1,
            explain: "脱离父级 overflow。",
          },
        ],
      },
    ],
  },
  {
    slug: "each-key",
    title: "列表 key 与复用",
    summary: "For 与 Index 的取舍。",
    level: "进阶",
    track: "进阶模式",
    minutes: 7,
    blocks: [
      {
        type: "text",
        title: "身份",
        body: "For 按项引用映射 DOM；重排时尽量复用。Index 按位置绑定，适合「固定长度原始数组」输入。错误 key / 乱用 Index 会导致输入框错位。",
      },
      { type: "demo", kind: "each-key", title: "动手：key 差异" },
      {
        type: "quiz",
        questions: [
          {
            id: "ek1",
            question: "可重排对象列表？",
            options: ["For + 稳定 id", "Index 永远更好", "无 key 随机", "table 布局"],
            answer: 0,
            explain: "For。",
          },
          {
            id: "ek2",
            question: "Index 更适合？",
            options: ["频繁重排的对象", "按位绑定的原始值数组", "路由", "CSS"],
            answer: 1,
            explain: "位置即身份时。",
          },
        ],
      },
    ],
  },
  {
    slug: "directives",
    title: "Directive 与 ref",
    summary: "use: 指令与 DOM 引用。",
    level: "进阶",
    track: "进阶模式",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "指令",
        body: "function model(el, value) { … } 然后 <input use:model={signal} />。ref={el => …} 获取 DOM。指令适合复用聚焦、点击外部、交叉观察等行为。",
      },
      {
        type: "code",
        title: "对应源码",
        lang: "tsx",
        code: `function focus(el: HTMLElement) {
  queueMicrotask(() => el.focus());
}

<input use:focus placeholder="自动聚焦" />`,
      },
      { type: "demo", kind: "action", title: "动手：聚焦指令" },
      {
        type: "quiz",
        questions: [
          {
            id: "di1",
            question: "DOM 行为复用？",
            options: ["use:directive", "仅 CSS", "只能 class 组件", "eval"],
            answer: 0,
            explain: "directive。",
          },
          {
            id: "di2",
            question: "拿 DOM 节点？",
            options: ["ref={el => …}", "document.write", "innerHTML 字符串 id 猜", "不可"],
            answer: 0,
            explain: "ref 回调。",
          },
        ],
      },
    ],
  },
  {
    slug: "perf-patterns",
    title: "性能模式",
    summary: "细粒度、拆分、避免过度 effect。",
    level: "进阶",
    track: "进阶模式",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "原则",
        body: "1) 保持细粒度 signal，别把整页塞一个大对象乱替换。2) 列表用 For。3) createEffect 只做同步副作用，别当派生。4) 重计算用 memo。5) 大子树可 lazy + 路由拆分。",
      },
      { type: "demo", kind: "state-reactive", title: "对照：细粒度更新" },
      {
        type: "quiz",
        questions: [
          {
            id: "pfp1",
            question: "派生值用？",
            options: ["createEffect 写 signal", "createMemo", "setInterval", "innerHTML"],
            answer: 1,
            explain: "memo。",
          },
          {
            id: "pfp2",
            question: "Solid 性能优势？",
            options: ["更大 VDOM", "细粒度订阅少做无用工作", "强制immutable 双缓存", "每次全量 HTML"],
            answer: 1,
            explain: "精确更新。",
          },
        ],
      },
    ],
  },
  {
    slug: "interview-solid",
    title: "面试串讲",
    summary: "原理一句话 + 对比。",
    level: "进阶",
    track: "进阶模式",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "口述提纲",
        body: "Solid：细粒度响应式 + 编译 JSX；组件只执行一次。对比 React（VDOM、函数重跑）、Vue（组件级依赖收集 + 模板编译）、Svelte（编译期写更新）。场景：高性能仪表盘、细粒度 UI、想要 React 生态 JSX 但不想重渲染模型。",
      },
      {
        type: "tip",
        body: "开口顺序：场景 → 原理一句话 → 代码点（signal/memo/For）→ 坑（解构、异步追踪）→ 全栈（SolidStart）。",
      },
      { type: "demo", kind: "state-reactive", title: "口述时配合此 Demo" },
      {
        type: "quiz",
        questions: [
          {
            id: "iv1",
            question: "Solid 性能优势来自？",
            options: ["更大 runtime VDOM", "细粒度订阅与编译", "强制每周重写", "双 VDOM"],
            answer: 1,
            explain: "细粒度。",
          },
          {
            id: "iv2",
            question: "组件函数默认？",
            options: ["每次更新重跑", "只执行一次", "永不执行", "仅 SSR"],
            answer: 1,
            explain: "一次创建。",
          },
        ],
      },
    ],
  },
];

export const TRACKS = [
  "基础",
  "进阶",
  "全栈准备",
  "全栈实训",
  "工程化",
  "进阶模式",
] as const;

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((l) => l.slug === slug);
}

export function getAdjacent(slug: string): {
  prev?: Lesson;
  next?: Lesson;
} {
  const i = getLessonIndex(slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? LESSONS[i - 1] : undefined,
    next: i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined,
  };
}

export function getLessonsByTrack(track: Lesson["track"]) {
  return LESSONS.filter((l) => l.track === track);
}

export function getAllQuizQuestions(): Array<
  QuizQuestion & { lessonSlug: string; lessonTitle: string }
> {
  const out: Array<
    QuizQuestion & { lessonSlug: string; lessonTitle: string }
  > = [];
  for (const lesson of LESSONS) {
    for (const block of lesson.blocks) {
      if (block.type === "quiz") {
        for (const q of block.questions) {
          out.push({
            ...q,
            lessonSlug: lesson.slug,
            lessonTitle: lesson.title,
          });
        }
      }
    }
  }
  return out;
}
