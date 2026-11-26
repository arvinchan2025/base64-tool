# ADR-0004：三语字典由 Server 选择、以 props 传给 client 组件（否决 LocaleContext）

- **状态**：已接受
- **日期**：2026-11-25
- **决策者**：Developer（实现）· Architect（定架构）
- **涉及范围**：`src/i18n/`、`ToolViewClient.tsx`、`ThemeToggle.tsx`、`LocaleSwitcher.tsx`

## 背景（Context）

`ToolViewClient` 是唯一 `'use client'` 且 import `core.ts` 的组件，其 UI 文案（按钮/标签/占位/状态/说明/FAQ）需要按三语（en/zh/es）本地化。需要决定：字典在何时、以何种方式选好并送达该 client 组件。

约束：`'use client'` 边界内仅 ToolViewClient 引 core；零网络；文案须 SSR 直出（SEO/GEO §6），不能依赖客户端运行时二次请求。

## 决策（Decision）

Server 侧 `app/[locale]/page.tsx` 读 `params.locale` → `loadDictionary(locale)` 选好整本字典对象，**通过 props 一次性下发给 `<ToolViewClient dict={dict} />`**；`dict` 为普通可序列化对象，经 RSC props 传输到客户端。`ThemeToggle` 同样收 `dict` prop；`LocaleSwitcher` 收 `currentLocale`（自身用 `loadDictionary` 取语言切换器文案）。

字典与类型集中在 `src/i18n/`：`dictionaries/en.ts` 导出 `Dict` 类型，`zh.ts`/`es.ts` 满足同一结构；`t.ts` 提供 `t(dict, path, vars)` 插值。

## 备选方案（Alternatives）

| 方案 | 优点 | 缺点 | 弃用原因 |
|------|------|------|---------|
| **Server props 递 dict（采用）** | SSR 直出、零额外请求；类型可静态检查；与 React Server/Client 边界天然契合 | 每次渲染传整本字典（小，可忽略） | — |
| LocaleContext（React Context 包 Provider） | 组件内免传参 | 需在 client 侧再选字典/二次 fetch，栅栏 SSR 直出；Provider 增加耦合 | 违背"文案 SSR 即可读"与零二次请求（GEO §6） |
| 客户端 `useLocale()` 从 URL 判断后自取字典 | 组件面体验一致 | 依赖 window/路由的客户端状态，SSR 阶段取不到或需水合后再渲染，破坏直出 | 与"关键内容服务端可见"冲突 |
| 每语言独立组件文件复制 | 简单 | 三份重复 UI，维护爆炸 | 违背 DRY，字典化更优 |

## 后果（Consequences）

- 正面：
  - 全部 UI 文案经 Server dict 直出，爬虫/AI 可直读（GEO §6）。
  - `Dict` 类型保证三语结构一致，漏 key 编译期报错。
  - 组件逻辑零改动，仅把硬编码换成 `dict.*` / `t()`。
- 负面：
  - 每个 client 组件需显式声明 `dict` prop 类型（新增 prop 契约）。
  - Server 与 client 共享同一套 dictionary 模块，需保证其不含浏览器/Node 专属副作用（当前均为纯对象与纯函数）。

## 何时重审（When to revisit）

- 若字典规模变大（如新增大量内容/FAQ 页）或需要异步懒加载某语言，应重审传递方式。
- 若引入复杂插值/复数逻辑，考虑迁移到成熟 i18n 库后重审。
