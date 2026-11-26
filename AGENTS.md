# AGENTS.md

## 1. 项目定位与技术栈
- **项目类型**：纯前端在线工具网站（无独立后端数据库，优先利用浏览器本地能力或边缘无状态计算）。
- **核心技术栈**：Next.js (App Router) + React + TypeScript + Tailwind CSS。
- **部署平台**：Vercel（要求每次变更都能通过严格的静态构建与类型检查）。

## 2. 常用命令（修改代码后必须验证）
- 安装依赖：`pnpm install`
- 本地开发：`pnpm dev`
- 类型检查：`pnpm tsc --noEmit`
- 代码规范：`pnpm lint`
- 生产构建：`pnpm build`（**提交或结束任务前必须确保构建无报错**）

## 3. 架构与开发规范（纯前端工具站核心约束）

### 3.1 渲染与客户端边界
- **默认 Server Component**：页面外壳、SEO Meta 信息、静态说明文案保持为 Server Component，以获得最佳首屏加载和搜索引擎收录。
- **按需使用 `"use client"`**：仅在涉及交互状态（`useState`、`useEffect`）、浏览器 API（`localStorage`、`FileReader`、Canvas、Web Workers、Clipboard）的最小子组件顶部添加 `"use client"`，禁止把整个 `page.tsx` 无脑标为客户端组件。
- **防 Hydration 报错**：读取 `localStorage`、`window`、`navigator` 或生成随机值/时间戳时，必须在 `useEffect` 中执行或做好客户端挂载判断，严禁服务端与客户端首次渲染输出不一致。

### 3.2 纯前端数据处理与性能
- **大文件/耗时计算不阻塞主线程**：涉及图片压缩、音视频处理、大文本/JSON 解析、加密哈希等 CPU 密集型工具逻辑时，优先封装为独立的纯函数（放在 `src/lib/`），必要时使用 Web Worker，避免页面卡死。
- **本地持久化规范**：用户配置、历史记录统一通过 `src/lib/storage.ts` 封装读写 `localStorage` / `IndexedDB`，并做好异常捕获（防止隐私模式报错）与版本兼容。
- **严禁引入重型后端依赖**：不要安装需要 Node.js 原生文件系统或长连接数据库的库；如需调用第三方公开 API，优先使用原生 `fetch` 并处理好 CORS 与错误降级。

### 3.3 Tailwind CSS 与视觉一致性（联动 DESIGN.md）
- **严格遵循 `DESIGN.md`**：所有新建或重构的 UI 组件，必须先读取根目录的 `DESIGN.md`，严格遵守其中定义的色彩令牌（Color Tokens）、字体层级、圆角、边框和暗黑/浅色模式规范。
- **样式编写原则**：
  - 优先使用 Tailwind CSS 原子类，禁止随意编写全局自定义 CSS 文件。
  - 动态类名拼接统一使用 `clsx` + `tailwind-merge`（如 `cn()` 工具函数），禁止使用字符串模板拼接不完整的 Tailwind 类名（如 ``bg-${color}-500``，会导致打包时样式丢失）。
- **工具站体验细节**：
  - 所有操作必须有即时反馈（如“复制成功”提示、文件拖拽高亮、处理中 Loading 态、空状态引导、清晰的错误提示）。
  - 必须完整适配移动端与桌面端响应式布局。
  
### 3.4 Google SEO 与搜索收录规范（工具站核心增长约束）
纯前端工具站依赖自然搜索流量，**每次新增或修改工具页面，必须严格执行以下 SEO 规范**：

1. **完整元数据（Next.js Metadata API）**
   - 每个工具页面的 `page.tsx`（Server Component）必须导出静态或动态 `generateMetadata`：
     - `title`：控制在 50–60 字符内，格式为 `[核心工具词 + 核心动作] - [站点品牌名]`（如 `JSON 格式化与校验工具 - 在线免费版`），严禁所有页面共用同一个默认标题。
     - `description`：控制在 140–160 字符内，自然包含核心长尾关键词、痛点解决方式及“免费/无需登录/本地处理”等高点击率卖点。
     - `alternates.canonical`：必须配置规范网址（Canonical URL），防止带参数 URL 造成重复内容降权。
     - `openGraph` 与 `twitter`：配置完整的社交分享卡片标题、描述与预览图。

2. **语义化 HTML 与内容结构（禁止纯空壳工具页）**
   - **单一 `<h1>` 原则**：每个页面有且仅有一个 `<h1>`，精准包含主关键词，且必须由服务端直接渲染（严禁放在 `"use client"` 懒加载组件内部）。
   - **首屏即工具，下方配内容**：交互式工具面板置于首屏；面板下方**必须**保留服务端渲染的静态图文板块（使用 `<section>`、`<h2>`、`<h3>`），包含：
     - 工具核心功能与使用步骤（How-to）
     - 典型应用场景与技术原理说明
     - 常见问题解答（FAQ，至少 3–5 组真实长尾搜索问答）
   - **内链网络**：页面底部或侧边栏必须包含“相关工具推荐”静态链接组件（使用 Next.js `<Link>`），确保所有工具页面在 2–3 次点击内可达。

3. **结构化数据（Schema.org JSON-LD）**
   - 每个工具页面必须在服务端注入合法的 `<script type="application/ld+json">`：
     - `SoftwareApplication` / `WebApplication`：标注 `name`、`applicationCategory`、`operatingSystem: "Any"` 及 `offers`（`price: "0"`）。
     - `FAQPage`：与页面下方的可见 FAQ 问答保持 100% 文字一致（严禁隐藏未展示的 Schema 内容，避免触发 Google 垃圾内容惩罚）。
     - `BreadcrumbList`：生成 `首页 > 分类 > 当前工具` 面包屑结构化数据。

4. **爬虫可索引性与站点地图**
   - 新增工具路由时，必须同步更新 `src/app/sitemap.ts`（动态生成所有工具页的 `url`、`lastModified`、`priority`）。
   - 保持 `src/app/robots.ts` 允许 Googlebot 抓取所有公开工具页及静态资源，禁止屏蔽 CSS/JS 文件。

5. **Core Web Vitals（核心网页指标）红线**
   - **防布局偏移（CLS < 0.1）**：所有工具输入框、结果预览区、图标与图片必须预设明确宽高或 `min-height`，异步加载组件必须配备等高 Skeleton 占位符。
   - **图片与资源优化**：全站图片统一使用 `next/image`（配置有意义的 `alt` 属性），重型第三方解析库使用 `next/dynamic` 按需动态加载，避免阻塞首屏 LCP。
   
### 3.5 GEO（生成式引擎优化 / AI 搜索引擎引用规范）
除传统 Google 搜索外，所有工具页面必须针对 ChatGPT Search、Perplexity、Google AI Overviews 等生成式引擎进行结构化信息暴露，提升 AI 推荐与引用率：

1. **站点级 AI 导航文件（`public/llms.txt` 与 `public/llms-full.txt`）**
   - 必须在 `public/` 目录下维护符合 `llms.txt` 标准的 Markdown 索引文件：
     - `public/llms.txt`：站点一句话定位、核心优势（如“纯浏览器本地运行、零数据上传、免费免注册”）及全站工具的结构化列表（`[工具名称](完整URL): 一句话核心功能与输入输出格式`）。
     - `public/llms-full.txt`：包含每个工具的详细参数、支持格式、限制条件与常见用法说明，供大模型一次性读取全站能力。
   - **每次新增或下线工具，必须同步更新 `public/llms.txt`（或通过构建脚本从 `src/config/tools.ts` 自动生成）**。

2. **AI 爬虫放行策略（`src/app/robots.ts`）**
   - 除非明确要求屏蔽训练，否则必须在 `robots.ts` 中显式允许主流 AI 搜索与检索爬虫访问（如 `OAI-SearchBot`、`ChatGPT-User`、`PerplexityBot`、`ClaudeBot`、`Google-Extended`、`Applebot-Extended`），确保工具页能进入实时检索索引。

3. **“结论前置”的语义化内容块（便于大模型直接切片引用）**
   - AI 引擎偏好高信息密度、事实明确、可直接摘录的段落。在工具下方的服务端渲染说明区中，必须包含以下标准化模块：
     - **TL;DR 核心摘要块（`<section aria-label="工具简介">`）**：用 2–3 句客观陈述句直接说明“该工具是什么、解决什么问题、支持的输入/输出格式、隐私安全机制（本地处理不上传服务器）”。
     - **结构化规格对比表（Markdown / HTML `<table>`）**：对于格式转换、压缩、编解码类工具，优先使用标准的语义化 `<table>` 列出支持的格式、最大限制、处理原理等参数（大模型极易解析并引用表格数据）。
     - **标准问答块（FAQ）**：问题直接采用用户向 AI 提问的自然语言句式（如“如何安全地在线格式化 JSON 而不泄露数据？”），答案第一句直接给出明确结论，避免空洞营销废话。

4. **实证与引用友好性（Information Gain）**
   - 在技术原理或 FAQ 板块中，适当引用公开标准或权威规范（如 RFC 标准、ISO 格式标准、W3C 规范、具体算法名称如 SHA-256 / WebP / Base64），增强内容在生成式引擎中的可信度权重。
   - 所有核心说明文字必须为**服务端直出 HTML**（纯文本可读），严禁依赖客户端 JS 点击 Tab 才加载的隐藏文本。

## 4. 目录结构约定
- `src/app/`：Next.js App Router 路由页面、全局布局（`layout.tsx`）与 SEO 元数据（`metadata`）。
- `src/components/ui/`：基础通用组件（按钮、输入框、弹窗、Toast、拖拽上传框等）。
- `src/components/tools/`：具体工具的业务交互面板与功能组件。
- `src/lib/`：纯 TypeScript 核心算法、格式转换、本地存储封装及辅助工具函数（**必须与 React UI 解耦，便于独立测试**）。
- `src/hooks/`：自定义 React Hooks（如剪贴板、防抖、本地存储同步等）。

## 5. 严禁事项（红线）
- 严禁在 TypeScript 中使用 `any` 或 `@ts-ignore` 掩盖类型错误。
- 严禁在客户端代码中硬编码任何敏感密钥（`NEXT_PUBLIC_` 以外的变量不可暴露给前端）。
- 严禁擅自修改 `next.config.*`、`tsconfig.json` 或替换现有的 UI 基础库，除非任务明确要求。
- 涉及工具核心算法修改时，必须同步检查边界输入（空输入、超大文件、非法格式、特殊字符）的容错处理。