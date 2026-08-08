import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftRight, BookOpen } from "lucide-react";
import { APP_VERSION_LABEL } from "@/lib/version";

export const Route = createFileRoute("/compare")({
  component: ComparePage,
});

const ROWS: { topic: string; react: string; vue: string; solid: string }[] = [
  {
    topic: "响应式源",
    react: "useState / useReducer",
    vue: "ref() / reactive()，.value",
    solid: "createSignal，读写 count() / setCount",
  },
  {
    topic: "派生",
    react: "useMemo",
    vue: "computed(() => …)",
    solid: "createMemo(() => …)",
  },
  {
    topic: "副作用",
    react: "useEffect",
    vue: "watch / watchEffect",
    solid: "createEffect / onMount",
  },
  {
    topic: "组件执行",
    react: "每次更新重跑函数",
    vue: "setup 一次 + 渲染更新",
    solid: "组件函数只执行一次",
  },
  {
    topic: "列表",
    react: "array.map + key",
    vue: "v-for + :key",
    solid: "<For each={…}> / <Index>",
  },
  {
    topic: "条件",
    react: "&& / 三元",
    vue: "v-if / v-show",
    solid: "<Show when={…}>",
  },
  {
    topic: "事件",
    react: "onClick={fn}",
    vue: "@click / v-on",
    solid: "onClick={fn}（JSX）",
  },
  {
    topic: "双向 / 表单",
    react: "value + onChange",
    vue: "v-model",
    solid: "value={x()} + onInput",
  },
  {
    topic: "Props",
    react: "props 对象",
    vue: "defineProps<>()",
    solid: "props 代理；mergeProps / splitProps",
  },
  {
    topic: "子→父",
    react: "回调 props",
    vue: "defineEmits + emit",
    solid: "回调 props",
  },
  {
    topic: "深层状态",
    react: "useState 不可变 / Zustand",
    vue: "reactive / Pinia",
    solid: "createStore 路径更新",
  },
  {
    topic: "异步数据",
    react: "useEffect + state / TanStack Query",
    vue: "watchEffect + ref",
    solid: "createResource",
  },
  {
    topic: "全栈",
    react: "Next.js 等",
    vue: "Nuxt",
    solid: "SolidStart",
  },
  {
    topic: "DOM 传送",
    react: "createPortal",
    vue: "Teleport",
    solid: "Portal",
  },
];

function ComparePage() {
  return (
    <div className="mx-auto max-w-4xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <ArrowLeftRight className="h-3.5 w-3.5" />
          对照 · {APP_VERSION_LABEL}
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          React / Vue ↔ Solid
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          同一概念在三套模型里的叫法。Solid 用 JSX，但更新模型是细粒度信号，不是 React 式整树重渲染。
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-surface-2 text-xs uppercase tracking-wider text-subtle">
            <tr>
              <th className="px-3 py-2.5 font-medium">概念</th>
              <th className="px-3 py-2.5 font-medium">React</th>
              <th className="px-3 py-2.5 font-medium">Vue</th>
              <th className="px-3 py-2.5 font-medium text-primary">Solid</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.topic} className="border-t border-border align-top">
                <td className="px-3 py-2.5 font-medium text-fg">{r.topic}</td>
                <td className="px-3 py-2.5 text-muted">{r.react}</td>
                <td className="px-3 py-2.5 text-muted">{r.vue}</td>
                <td className="px-3 py-2.5 text-fg">{r.solid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-sm text-muted">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" />
          回首页按路径学
        </Link>
      </p>
    </div>
  );
}
