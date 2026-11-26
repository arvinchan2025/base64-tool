# ADR-0003：middleware rewrite 注入 locale（非路径 308）

- **状态**：已接受
- **日期**：2026-11-25
- **决策者**：Developer（实现）· Architect（定架构）
- **涉及范围**：项目根 `middleware.ts`、路由解析、SEO canonical / hreflang

## 背景（Context）

按《项目结构规范.md》第 4 节 i18n：

- 页面统一放 `app/[locale]/`，不为根建页面；`/` 默认 en（地址栏 `/` 不变）。
- `/en` 与 `/` 同内容、canonical 指向 `/`；`/zh`、`/es` 对应。
- 不按 Accept-Language 自动跳。

早期终版 spec §3 曾写"`/en` → **308** 重定向到 `/`"（路径 308 写法）。本 ADR 依据《项目结构规范.md》第 4 节将其替换为 middleware rewrite 注入 locale 的方案。

## 决策（Decision）

用项目根 `middleware.ts` 做 **内部 rewrite 注入 locale**，而非对外 308 跳转：

> 注：因 `app/` 位于项目根（非 `src/app`），middleware 需放在项目根 `middleware.ts` 才能被 Next.js 识别。

- 首段已是 `en|zh|es` → `NextResponse.next()` 直接放行（不读 Accept-Language）。
- 其余（含 `/` 与未知路径）→ clone URL 并把 pathname 改写为 `/en…` 后 `NextResponse.rewrite(url)`，**浏览器地址栏 URL 不变**。
- `/en` 与 `/` 都由 `app/[locale]`（locale=en）渲染，内容一致；canonical 指向 `/`。
- `config.matcher` 排除 `_next/`、`robots.txt`、`sitemap.xml`、`/.well-known`、带扩展名静态文件。

## 备选方案（Alternatives）

| 方案 | 优点 | 缺点 | 弃用原因 |
|------|------|------|---------|
| middleware 对 `/en` 发 308 → `/` | 语义明确，URL 收敛到 `/` | 多一次跳转；`/en` 不再单独可达；spec 旧写法依赖客户端跳转，抓取链多一跳 | 违背"不自动跳转/地址栏不变"，且 `/en` 可达有利于 hreflang 对称性；被《项目结构规范.md》§4 显式取代 |
| 在 `app/[locale]` 的 generateStaticParams 外再用 `app/page.tsx` | 根路径天然映射 | 违反"不为根建页面"；根 layout 与 [locale] layout 重复 | 需删除根 layout（另见 ADR-0005） |
| 按 Accept-Language 自动跳目标语言 | 体验"智能" | 非用户显式选择；导致 SEO 内容不确定 | spec 明确"不按 Accept-Language 自动跳" |

## 后果（Consequences）

- 正面：
  - 浏览器地址栏 `/` 不变，无 308 跳转；`/en`、`/zh`、`/es` 均可达。
  - `/`、`/en` 同内容、canonical 归一至 `/`，配合 hreflang 避免重复页判定。
  - 未知路径 rewrite 到 `/en…` 后无页面 → 404（`dynamicParams=false`），无空页。
  - 零网络、零用户数据，middleware 触达面最小。
- 负面：
  - middleware 对非静态请求有一次 rewrite 开销（轻微，可忽略）。
  - 依赖 matcher 准确排除静态资源，需在自测中覆盖。

## 何时重审（When to revisit）

- 若后续需要 `/en` 对外不可见或改成 301（历史 308 spec 重新启用），应重审。
- 若引入子路径内容页（如 `/zh/guide`）需扩展 matcher 与 locale 前缀逻辑时重审。
