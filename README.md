# base64-tool — 本地优先 Base64 工具网站

> 项目归属：`base64tool`（`projects/base64-tool/`）。技术栈：**Next.js（App Router）+ TailwindCSS + TypeScript，部署 Vercel**。
> 需求来源：`team/coordination/to-firmior/REQ0001-本地优先base64工具.md`（三阶段）、`REQ0002-补充UIUX设计能力.md`（设计能力）。
> 终版规格：见 `docs/REQ0001-REQ0002-final-spec.md`。

## 结构

```
base64-tool/
├── src/        代码（codec 纯 TS 库 + components）— 已由根目录迁入
├── app/        App Router（layout/page/robots/sitemap）
├── scripts/    测试等脚本
├── archive/    旧静态版归档
├── docs/       项目特性文档（终版 spec）
└── README.md
```

> 路径基准：`team/design-system.md` 中的 `src/`、`app/` 等路径指本项目根 `projects/base64-tool/`。

## 核心卖点
- 本地优先（零上传、断网可用）；双向编解码 + 中文（UTF-8/GBK）+ 批量 + 文件 + URL-safe
- Base64 非加密提示；文件 ≤50MB 拦截；无登录、免费
- 硬边界：编解码纯客户端组件执行，敏感数据不上传服务器

## i18n（待落地）
- 三语：英语（默认）、中文、西语（en / zh / es）
- 页面统一放 `app/[locale]/` 动态段；`/` 与 `/en` 都走 `app/[locale]`（en），`/zh`、`/es` 对应语言；**不为根目录单独建页面**
- 不按 Accept-Language 自动跳；配 hreflang + 各语言 canonical（`/en` canonical 指向 `/`）

## 状态
- 阶段1（MVP）CP-完成验收通过（T0005）：tsc 0 / 单测 40 / next build 0（静态页）
- 设计系统 `team/design-system.md` V1.0；Designer 角色 `.firmior/agent/designer.md`
- 待办：REQ0002 UI 应用 + i18n + 阶段2/3（T0006/T0007）；Vercel 上线待顶层人工签字
