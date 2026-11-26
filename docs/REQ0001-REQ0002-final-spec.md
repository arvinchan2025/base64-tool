# base64-tool 项目 · 终版需求规格（REQ0001 + REQ0002 沉降）

> 归属项目：`base64tool`（目录 `projects/base64-tool/`）。
> 本文件是 REQ0001（本地优先 Base64 工具网站）与 REQ0002（UI/UX 设计能力）在本项目内的**终版规格沉降**，供后续阶段与部署参考。阶段1（MVP）已达 CP-完成验收通过（T0005）。

## 0. 项目身份

- 目录：`projects/base64-tool/`（`src/` + `app/` + `docs/` + `README.md`）
- 技术栈：**Next.js (App Router) + TailwindCSS + TypeScript，部署 Vercel**
- 硬边界：Base64 编解码**纯浏览器（客户端组件）执行**；Vercel 仅托管页面；敏感数据不上传服务器；"零上传"不被部署削弱
- 设计能力：**shadcn/ui + Radix + Tailwind + Geist/Inter，深色模式优先**（设计系统：`team/design-system.md`，Designer 角色：`.firmior/agent/designer.md`）

## 1. REQ0001 · 本地优先 Base64 工具网站

### 1.1 定位
本地优先（零上传、断网可用）、双向、中文友好、批量、文件支持；架构上 SEO/GEO 就绪，为后续 ads 变现预留。

### 1.2 三阶段范围
- **阶段1（MVP · 工具 + SEO 技术基础）**：双向编解码同页；纯浏览器计算（文本+文件零上传，断网可用）；字符集 UTF-8/GBK(GB18030)/ASCII；批量逐行；URL-safe；图片/文件编解码与下载；复制剪贴板；无登录免费；SEO 技术基础（语义化 HTML、sitemap、robots、canonical、移动优先、HTTPS、CWV 达标、基础 Schema）。Out：账号、服务端存储、协作、移动 App、广告。
- **阶段2（SEO+GEO 增长）**：内容引擎、全套 Schema、llms.txt、多语言、工具矩阵内链、可引用性。
- **阶段3（Ads 变现）**：AdSense 隐私友好/非个性化、延迟加载、不进工具主操作区、数量受限、"广告脚本≠工具上传数据"说明。

### 1.3 阶段1 验收（B1–B9，T0005 已全绿）
- B1 文本往返（UTF-8 与 GBK 各一次）；B2 文件零上传/断网（代码级 ✅，Vercel 瀑布/离线待实测）；B3 批量逐行；B4 URL-safe；B5 无登录免费 + "Base64 非加密"提示；B6 >50MB 拦截；B7 SoftwareApplication JSON-LD；B8 CWV 代码级（真实 Lighthouse 待 Vercel）；**B9 工具 UI 符合设计系统规范**（REQ0002 挂接，随 REQ0002 UI 应用后验收）。

### 1.4 技术决策（ADR）
- ADR-0001：Next.js App Router + Tailwind + Vercel；原生 JS codec 库（客户端）；全工程 TS。`team/ADR/ADR-0001-base64工具技术选型.md`
- ADR-0002：文件处理内存上限 ≤50MB 拦截。`team/ADR/ADR-0002-文件处理内存上限50MB.md`

## 2. REQ0002 · UI/UX 设计能力

- 新增第 8 角色：`.firmior/agent/designer.md`（UI/UX 设计师，subagent，无联网）。
- 《设计系统规范》：`team/design-system.md`（V1.0，生效中）——tokens（色板/字体/间距/圆角/阴影）+ 组件（shadcn/ui+Radix）+ 交互 + 深色模式 + "Claude 式现代感"要点；路径基准 `projects/base64-tool/`。
- 挂接：阶段1 验收加 **B9**；Reviewer 评审清单加 **UI/UX 一致性**。
- 状态：已批复（并入 T0005 阶段1 收尾）；designer.md 与 design-system.md 已就位；**UI 应用（Developer 按规范收敛 ToolViewClient）+ Designer/Reviewer 验证 + QA 复验 B1–B9 + 回归** 待执行（排程项）。

## 3. 项目结构 & i18n（项目结构规范）

- 结果：base64 工具代码已由根目录 `src/` 迁入 **`projects/base64-tool/src/`**（同步 `app/`、配置、`scripts/`、`archive/`），回归验证绿（tsc 0 / 单测 40 / next build 0）。根目录仅剩共享 `.firmior/`、`projects/`、`team/`。
- i18n（待 Architect/Developer 落地排程）：默认英语；`/` rewrite 到英文页（地址栏不变）；`/en` → **308** 重定向到 `/`；中文 `/zh`；**不按 Accept-Language 自动跳**；hreflang + 各语言 canonical 防重复内容。实现：`app/en|zh`（或 `app/[locale]`）+ middleware。

## 4. 状态与后续排程

- 阶段1 完成并通过验收（CP-完成）；结构迁移完成且回归绿。
- 待办（排程项，均在 Vercel 上线前就其位）：
  1. **REQ0002 UI 应用**（Developer 按设计系统收敛 UI + 深色模式 + shadcn/ui/Radix）→ Designer/Reviewer 验证 UI 一致性 → QA 复验 B1–B9 + 回归。
  2. **i18n**（默认英 / /en 308 / /zh / 不自动跳，hreflang/canonical）。
  3. 阶段2（T0006 SEO+GEO）、阶段3（T0007 Ads）排入后续。
- **顶层人工闸**：Vercel 实际上线/生产发布须人类签字确认后方可放行；上线前替换 https 占位域名为真实域名并回归 canonical/sitemap/robots；真实 Lighthouse CWV 与断网瀑布零出站待部署实测。
