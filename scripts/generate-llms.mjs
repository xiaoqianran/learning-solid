import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public");
const src = fs.readFileSync(path.join(root, "src/data/lessons.ts"), "utf8");
fs.mkdirSync(outDir, { recursive: true });

const lessonBlocks = [];
const re =
  /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?summary:\s*"([^"]+)"[\s\S]*?level:\s*"([^"]+)"[\s\S]*?track:\s*"([^"]+)"[\s\S]*?minutes:\s*(\d+)/g;
let m;
while ((m = re.exec(src))) {
  lessonBlocks.push({
    slug: m[1],
    title: m[2],
    summary: m[3],
    level: m[4],
    track: m[5],
    minutes: +m[6],
  });
}

const SITE = "https://xiaoqianran.github.io/learning-solid";
const byTrack = new Map();
for (const l of lessonBlocks) {
  if (!byTrack.has(l.track)) byTrack.set(l.track, []);
  byTrack.get(l.track).push(l);
}

const lines = [
  "# learning-solid",
  "",
  "> 交互式中文 SolidJS / SolidStart 教程：讲解 + 源码 + Live Demo + 测验 + Playground + 工坊。",
  "> 权威以 [docs.solidjs.com](https://docs.solidjs.com/) 为准。",
  "",
  `完整上下文（全文）：[${SITE}/llms-full.txt](${SITE}/llms-full.txt)`,
  "",
  "## 官方权威（务必优先）",
  "",
  "- [docs.solidjs.com](https://docs.solidjs.com/)",
  "- [SolidStart](https://docs.solidjs.com/solid-start)",
  "- [官方 Playground](https://playground.solidjs.com/)",
  "- [solidjs/solid GitHub](https://github.com/solidjs/solid)",
  "",
  "## 站点入口",
  "",
  `- [首页大纲](${SITE}/)`,
  `- [文档地图](${SITE}/docs)`,
  `- [Playground](${SITE}/playground)`,
  `- [工坊](${SITE}/studio)`,
  `- [对比](${SITE}/compare)`,
  `- [速查表](${SITE}/cheatsheet)`,
  `- [学习中心](${SITE}/hub)`,
  `- [结业证明](${SITE}/certificate)`,
  "",
];
for (const [track, list] of byTrack) {
  lines.push(`## 路径 · ${track}`, "");
  for (const l of list) {
    lines.push(
      `- [${l.title}](${SITE}/lesson/${l.slug}): ${l.summary}（${l.level} · ${l.minutes} 分钟）`,
    );
  }
  lines.push("");
}
fs.writeFileSync(path.join(outDir, "llms.txt"), lines.join("\n"));

const full = [
  "# learning-solid — full curriculum",
  "",
  `生成自本站 ${lessonBlocks.length} 课。语义以 docs.solidjs.com 为准。`,
  "",
];
// include text/code blocks roughly
const parts = src.split(/\{\s*slug:\s*"/).slice(1);
for (const part of parts) {
  const slug = part.match(/^([^"]+)/)?.[1] ?? "";
  const title = part.match(/title:\s*"([^"]+)"/)?.[1] ?? slug;
  const summary = part.match(/summary:\s*"([^"]+)"/)?.[1] ?? "";
  full.push(`# ${title}`, "", `> ${summary} · /lesson/${slug}`, "");
  for (const tm of part.matchAll(/type:\s*"text"[\s\S]*?(?:title:\s*"([^"]*)"[\s\S]*?)?body:\s*"((?:\\.|[^"\\])*)"/g)) {
    if (tm[1]) full.push(`### ${tm[1]}`, "");
    full.push(tm[2].replace(/\\n/g, "\n").replace(/\\"/g, '"'), "");
  }
  for (const cm of part.matchAll(/type:\s*"code"[\s\S]*?(?:title:\s*"([^"]*)"[\s\S]*?)?(?:lang:\s*"([^"]*)"[\s\S]*?)?code:\s*`([^`]*)`/g)) {
    if (cm[1]) full.push(`### ${cm[1]}`, "");
    full.push("```" + (cm[2] || "tsx"), cm[3], "```", "");
  }
}
fs.writeFileSync(path.join(outDir, "llms-full.txt"), full.join("\n"));
console.log("Wrote llms", lessonBlocks.length);
