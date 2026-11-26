# ADR-0005：删除根 layout，`app/[locale]/layout.tsx` 为唯一根布局

- **状态**：已接受
- **日期**：2026-11-25
- **决策者**：Developer（实现）· Architect（定架构）
- **涉及范围**：`app/` 目录结构、`app/[locale]/layout.tsx`、`globals.css`、`app/robots.ts`、`app/sitemap.ts`

## 背景（Context）

国际化为三语 en/zh/es 后，需要每语言一个 `<html lang>`、独立 title/description/canonical/hreflang/JSON-LD。原实现是单一根 `app/layout.tsx`（`<html lang="zh-CN">`、固定中文 metadata、内联 SoftwareApplication JSON-LD），无法按 locale 区分。若在根 layout 之外再套一层 `[locale]/layout`，会造成两套 `<html>`/`<body>` 眉根冲突（Next 不允许 root layout 下再套 html/body）。

## 决策（Decision）

**删除根 `app/layout.tsx` 与根 `app/page.tsx`**，新建 `app/[locale]/layout.tsx` 作为**唯一根布局**：

- `<html lang={langAttr(locale)} suppressHydrationWarning>`。
- `export const dynamicParams=false`；`generateStaticParams() => ['en','zh','es']`。
- `generateMetadata({ params })`（Next 14.2 同步 params）→ per-locale title/description、`alternates.{canonical,languages}`、openGraph。
- 内联 SoftwareApplication JSON-LD（本地化）；import `globals.css`。
- 含 ThemeProvider + Header(LocaleSwitcher+ThemeToggle) + Footer，文案取字典。

`app/[locale]/page.tsx`（Server）读 `params.locale` → `loadDictionary` → `<ToolViewClient dict>`。`robots.ts` / `sitemap.ts` 保持在 `app/` 根（metadata 路由，不依赖 layout），middleware matcher 已把它们排除在 locale 注入之外。

## 备选方案（Alternatives）

| 方案 | 优点 | 缺点 | 弃用原因 |
|------|------|------|---------|
| **删根 layout，[locale] 为唯一根布局（采用）** | html/body 唯一；metadata 天然 per-locale；符合"不为根建页面" | 需保证所有非 [locale] 路由（robots/sitemap）不依赖 layout | — |
| 保留根 layout + [locale] 内层 layout | 根 shell 复用 | Next 禁止 root layout 下再出现 html/body；metadata 冲突 | 架构不允许，MUST 拒绝 |
| 根 layout 动态读 params | 单个 layout 覆盖多语言 | 根 layout 处无 params（只在 generateMetadata 有）；仍难做 per-locale html lang | 与 App Router 语义不符 |

## 后果（Consequences）

- 正面：
  - 每语言一套 `<html lang>`、canonical、hreflang、JSON-LD，SSR/SSG 直出（SEO §3、GEO §6）。
  - 结构清晰：`robots.ts`/`sitemap.ts`（无 layout）+ `[locale]` 页（有唯一根布局）。
- 负面：
  - 根 `app/` 下不再有 layout，非 [locale] 路由（robots/sitemap）默认不带 shell（本就无需）。
  - 未来若新增元路由（如 `manifest.ts`、`llms.txt`）须确保与 middleware matcher 兼容。

## 何时重审（When to revisit）

- 若需要为所有 locale 共享的全局脚本/字体（如 `next/font` 在根注入）或新增特殊路由，应重审布局分层与 middleware matcher。
