# learning-Solid

交互式中文 **SolidJS / SolidStart** 教程（TanStack Start + Vite 壳）。

参考 [learning-vue3](https://github.com/xiaoqianran/learning-vue3) 与 [learning-svelte](https://github.com/xiaoqianran/learning-svelte) 同构：课程 + Demo + 测验 + Playground + 全栈工坊。

**在线访问：** [https://xiaoqianran.github.io/learning-solid/](https://xiaoqianran.github.io/learning-solid/)  
**仓库：** [https://github.com/xiaoqianran/learning-solid](https://github.com/xiaoqianran/learning-solid)

---

## 这是什么

面向想系统学习 **SolidJS**（细粒度响应式 + JSX）并过渡到 **SolidStart 全栈** 的同学。

你可以：

- 按路径学完 **33 节** 课程（讲解 + 源码 + 交互 Demo + 小测验）
- 在 **组件实验室** 里浏览真实 Solid 示例源码
- 在 **全栈工坊** 里练登录、401、笔记 CRUD（模拟 REST）
- 用 **速查表 / React·Vue 对照 / 学习中心 / 错题本 / 结业证明** 跟进度

> 说明：本站本身用 React + TanStack Start 承载教学内容；Demo 用行为模拟帮助建立 Solid 心智。真正项目请用 `npm create solid@latest`。

---

## 功能一览

| 模块 | 路径 | 说明 |
|------|------|------|
| 课程 | `/lesson/:slug` | 正文、源码、Live Demo、测验 |
| 首页大纲 | `/` | 搜索、路径筛选、进度 |
| Playground | `/playground` | Solid 示例源码 + 预览 |
| 全栈工坊 | `/studio` | 模拟 API + 闯关 |
| 文档地图 | `/docs` | 对照 docs.solidjs.com |
| 对比 | `/compare` | React / Vue ↔ Solid |
| 主题 | 全局 | Catppuccin（Mocha… + Accent） |
| 速查表 | `/cheatsheet` | API 一页扫 |
| 学习中心 | `/hub` | 打卡、收藏、进度 |
| 练习场 / 错题 | `/lab` `/mistakes` | 刷题 |
| 结业证明 | `/certificate` | 全部完成后解锁 |

### 全栈工坊演示账号

```text
邮箱：demo@solid.dev
密码：password123
```

---

## 学习路径

| 路径 | 你学到什么 |
|------|------------|
| **基础** | JSX、Signal、Memo、For、事件、表单、组件 |
| **进阶** | Router、Store、常见坑、脚手架 |
| **全栈准备** | children、Context、Resource、守卫、校验 |
| **全栈实训** | REST、Token、SolidStart、毕业作品 |
| **工程化** | TS、API Client、测试、部署 |
| **进阶模式** | Portal、key、指令、性能、面试串讲 |

建议：`基础 → 进阶 → 全栈准备 → 工坊闯关 → 工程化 → 进阶模式 → 自己的作品`

---

## 本地运行

```bash
git clone https://github.com/xiaoqianran/learning-solid.git
cd learning-solid
npm install
npm run dev
```

GitHub Pages：`npm run build:pages`（`GITHUB_PAGES=true`）。

## 技术栈

React + TanStack Start + Tailwind（教程壳）· 内容面向 SolidJS
