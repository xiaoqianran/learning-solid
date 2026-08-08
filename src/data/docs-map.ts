/** 文档地图：docs.solidjs.com ⇄ 本站课 */
export type DocItem = {
  title: string;
  official: string;
  lessonSlug?: string;
  note?: string;
};

export type DocSection = {
  id: string;
  title: string;
  items: DocItem[];
};

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "official",
    title: "官方入口",
    items: [
      { title: "solidjs.com", official: "https://www.solidjs.com/", note: "官网" },
      { title: "Docs", official: "https://docs.solidjs.com/", note: "文档首页" },
      { title: "SolidStart", official: "https://docs.solidjs.com/solid-start", note: "全栈框架" },
      { title: "Playground", official: "https://playground.solidjs.com/", note: "官方演练场" },
      { title: "GitHub", official: "https://github.com/solidjs/solid", note: "源码" },
    ],
  },
  {
    id: "core",
    title: "Solid core",
    items: [
      { title: "Introduction", official: "https://docs.solidjs.com/", lessonSlug: "intro" },
      { title: "JSX / Rendering", official: "https://docs.solidjs.com/concepts/components/basics", lessonSlug: "template" },
      { title: "createSignal", official: "https://docs.solidjs.com/reference/basic-reactivity/create-signal", lessonSlug: "reactivity" },
      { title: "createMemo", official: "https://docs.solidjs.com/reference/basic-reactivity/create-memo", lessonSlug: "derived" },
      { title: "<For>", official: "https://docs.solidjs.com/reference/components/for", lessonSlug: "list-render" },
      { title: "Events", official: "https://docs.solidjs.com/concepts/components/event-handlers", lessonSlug: "events" },
      { title: "Forms", official: "https://docs.solidjs.com/guides/complex-state-management", lessonSlug: "forms" },
      { title: "Components", official: "https://docs.solidjs.com/concepts/components/basics", lessonSlug: "components" },
      { title: "Props", official: "https://docs.solidjs.com/concepts/components/props", lessonSlug: "props-events" },
      { title: "Lifecycle", official: "https://docs.solidjs.com/reference/lifecycle/on-mount", lessonSlug: "lifecycle" },
      { title: "Signals practice", official: "https://docs.solidjs.com/concepts/intro-to-reactivity", lessonSlug: "signals-practice" },
      { title: "createStore", official: "https://docs.solidjs.com/reference/stores/create-store", lessonSlug: "stores" },
      { title: "children", official: "https://docs.solidjs.com/reference/component-apis/children", lessonSlug: "children" },
      { title: "Context", official: "https://docs.solidjs.com/reference/component-apis/create-context", lessonSlug: "context" },
      { title: "createResource", official: "https://docs.solidjs.com/reference/basic-reactivity/create-resource", lessonSlug: "async-data" },
      { title: "Directives", official: "https://docs.solidjs.com/reference/jsx-attributes/use", lessonSlug: "directives" },
      { title: "Portal", official: "https://docs.solidjs.com/reference/components/portal", lessonSlug: "portal" },
      { title: "Performance", official: "https://docs.solidjs.com/guides/performance", lessonSlug: "perf-patterns" },
    ],
  },
  {
    id: "router-start",
    title: "Router & SolidStart",
    items: [
      { title: "@solidjs/router", official: "https://docs.solidjs.com/solid-router", lessonSlug: "router" },
      { title: "SolidStart intro", official: "https://docs.solidjs.com/solid-start", lessonSlug: "solidstart-map" },
      { title: "Route data / load", official: "https://docs.solidjs.com/solid-start/building-your-application/data-fetching", lessonSlug: "async-data" },
      { title: "Server functions", official: "https://docs.solidjs.com/solid-start/building-your-application/api-routes", lessonSlug: "rest-api" },
      { title: "Deploying", official: "https://docs.solidjs.com/solid-start/building-your-application/deploying", lessonSlug: "deploy-prod" },
    ],
  },
];

export function docsCoverage() {
  const items = DOC_SECTIONS.flatMap((s) => s.items);
  const linked = items.filter((i) => i.lessonSlug).length;
  return { total: items.length, linked, pct: Math.round((linked / items.length) * 100) };
}
