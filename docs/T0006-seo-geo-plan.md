# T0006 — base64-tool 阶段2 SEO/GEO 内容与增长规划

**产出角色**：Growth（内容/SEO/GEO 第9角色）
**目标项目**：`projects/base64-tool`（Next.js App Router / `app/[locale]/`，i18n en/zh/es，`/`=en canonical）
**规划性质**：仅内容与 SEO/GEO 规划，供 Developer 落地、Reviewer/QA 验收引用；**不实现代码**。
**权威引用**：`team/seo-playbook.md`（§1.1 内容矩阵 / §1.2 长尾词 / §1.3 多语言 / §3 技术 SEO / §4 外链工具矩阵 / §5 路线图）、`team/geo-playbook.md`（§1 说清用途 / §2 工具页 / §3 可引用事实 / §4 FAQ / §5 E-E-A-T / §6 可访问 / §8 效果观测）、`REQ0001-REQ0002-final-spec.md`、`src/i18n/dictionaries/en.ts`（复用，不重造）。
**红线**：全程禁联网；凡需外部数据 / 真实主体信息标「⚠待需求导入者补充」，**不得伪造**。

---

## 1. 内容矩阵（三语）

> 依据 seo-playbook §1.1、geo-playbook §1/§2。落点分三类：**扩充单页内 section**（不新增 URL，改动最小、P0）、**新增独立落地页**（承接信息型搜索与 E-E-A-T，P1/P2）、**保持原位仅优化**。
> URL 均落在 `app/[locale]/` 体系下（`/`=en；落地页建议 `/{locale}/...`）。每新增 URL 需在三语各配 canonical/hreflang（Developer 实现时处理，见 §5）。

### 1.1 三语页面/内容块清单

**图例**：`[扩]`=扩充单页内 section；`[新]`=新增独立落地页；`[改]`=就地优化。

| # | URL 建议（en 为例，三语各一份 `/[locale]`） | 类型 | 标题（Title 示例） | 描述（Meta 要点） | 落点/内容 | 优先级 |
|---|---|---|---|---|---|---|
| C1 | `/`（现有） | [改] | 现 `Base64 Online Tool — Local-First, Zero Upload, Free` | 复用现 description；**补"输入/输出/适合谁表达"**（geo §1；见 D0） | 首屏即工具；工具下补说明/FAQ anchor | **P0** |
| C2 | `/`（现有） | [扩] | — | — | 工具下方新增 **「Format & Encodings」科普 section**：UTF-8/GBK/ASCII 何时选、Base64URL 用途、base64≠加密（现 docs 已部分有，补内链锚点） | **P0** |
| C3 | `/about` | [新] | `About — Base64 Toolbox (team, contact, maintenance)` | 谁在做、使命、无上传承诺、维护记录、更新日期 | **E-E-A-T 主页**（geo §5）：团队署名、联系、维护日志、更新日期 | P1（⚠需真实主体/署名/邮箱，否则 P2 降级为"角色署名"） |
| C4 | `/privacy` | [新] | `Privacy — Zero upload, no data collection` | 明确数据不出设备、无采集、无 Cookie 追踪 | **隐私政策页**（geo §5）：本地计算、无服务端、无日志、Ads 预留措辞 | **P0**（文案可先行，主体名可占位待补） |
| C5 | `/status` | [新] | `Service status — all processing is local` | 服务状态说明：`/`=纯静态托管、功能状态、已知限制 | **服务状态页**（geo §5）：零后端声明、状态如何观测、谁校验 | P1（⚠状态源数据待需求导入者/QA 提供） |
| C6 | `/guides/base64-encode-utf8` | [新] | `How to Base64 encode UTF-8 (Chinese, no mojibake) — guide` | 步骤 + 中文不乱码要点 + 链接工具 | **教程落地页**（承接信息型 w/ 内链到 `/`，geo §4） | P1 |
| C7 | `/guides/base64-decode-gbk` | [新] | `Decode Base64 to GBK / GB18030 (fix mojibake) — guide` | 乱码修复场景 + 步骤 + 链接工具 | **避坑/教程落地页** | P1 |
| C8 | `/guides/base64-file-encode` | [新] | `Encode a file (image) to Base64 data URL locally — no upload` | ≤50MB、本地处理、下载回原文件 | **文件场景落地页** | P1 |
| C9 | `/faq` | [新] | `Base64 FAQ — real questions & honest answers` | 聚合 §4 三语 FAQ，做成 FAQPage Schema | **FAQ 中心页**（geo §4；可内链各 guides） | **P0**（FAQ 文案可先行） |
| C10 | `/guides/base64-vs-encryption` | [新] | `Base64 vs encryption: what it is and isn't` | 澄清"Base64 非加密"（现 alerts 已述，延展百科） | **百科/科普落地页** | P2 |
| C11 | `/guides/base64-url-safe` | [新] | `Base64URL (URL-safe base64) — when and why` | 何时用 `-`/`_` 无 `=`，与标准 Base64 差异 | **格式对比落地页**（seo §1.1） | P2 |
| C12 | `/guides/base64-vs-hex` | [新] | `Base64 vs Hex: encoding formats compared` | 长度/可读性/传输场景对照表 | **格式对比落地页** | P2 |

> 单页工具站阶段，**P0 集中在"改单页 + 补 FAQ/隐私"，不上大量 URL**；P1 落地页按"真实问题→拆页→内链工具"节奏各语分批建（seo §5 步骤2）；P2 作内容扩充储备。**落地页 Title/Description/正文三语各自地道，忌机翻（seo §1.3）**。

---

## 2. 长尾词/关键词（三语，各 5–10）

> 依据 seo-playbook §1.2：避大词（"base64 encoder"），切细分长尾（格式组合/人群/属性）。均为基于现有功能的本地产出；**搜索量、竞品、CTR 等外部数据 ⚠待需求导入者补充**。

### en（英语，默认）
1. `base64 encode utf-8 no upload`（属性+格式）
2. `base64 decode without data leaving browser`（隐私/零上传属性）
3. `base64 encode chinese gbk online`（人群/地域）
4. `fix base64 mojibake gb18030`（避坑场景）
5. `base64 encode file to data url locally offline`（文件+离线属性）
6. `base64url url-safe encode no padding`（格式细分）
7. `batch base64 encode multiple lines online`（批量能力）
8. `base64 not encryption explain`（科普/信息型）
9. `base64 image to data uri 50mb limit`（文件+限制真值）

### zh（中文）
1. `base64 在线 中文不乱码 零上传`（属性组合）
2. `base64 编码 UTF-8`（格式）
3. `base64 解码 GBK GB18030 乱码 修复`（人群/避坑）
4. `base64 图片转 data url 本地转换 不上传`（文件+隐私）
5. `批量 base64 编码 逐行 工具`（批量）
6. `base64 不是加密 说明`（科普）
7. `url-safe base64 在线`（格式细分）
8. `无需登录 免费 base64 工具`（属性）
9. `50MB 以内 文件 base64 转换`（限制真值）

### es（西班牙语）
1. `base64 codificar utf-8 sin subir archivos`（属性+零上传）
2. `base64 decodificar chino gbk sin mojibake`（人群/避坑）
3. `codificar base64 archivo a data url local`（文件）
4. `base64url seguro url-safe en línea`（格式细分）
5. `base64 no es cifrado`（科普）
6. `codificación base64 por lotes por línea`（批量）
7. `convertir imagen a base64 gratis sin registro`（人群/属性/免费）
8. `base64 gb18030 decodificar en línea`（格式/地域）
9. `base64 límite 50MB archivo`（限制真值）

> ⚠待需求导入者：各词搜索量、竞争度、建议优先级排序、各语真实用户表述校验。

---

## 3. GEO 可信度建设（E-E-A-T）补位

> 依据 geo-playbook §5。阶段1 已具 `SoftwareApplication` JSON-LD / 零外部脚本；**当前缺：联系/隐私/服务状态/团队署名/维护记录/更新日期**。

### 3.1 需补的要素（三语各一份，复用 dict 结构）

| 要素 | 页面落点 | 缺什么 → 状态 | 哪些 ⚠待需求导入者 |
|---|---|---|---|
| 团队/作者署名 | `/about`（C3） | 无署名 → 建议"独立开发者角度的项目署名 + 维护者 role" | ⚠真实姓名/团队主体/组织名 |
| 联系方式 | `/about`+footer | 无邮箱/渠道 → 建议 `contact` 邮箱或公开 issue/mailto | ⚠真实联系邮箱/渠道 |
| 隐私政策 | `/privacy`（C4） | 无 → 需写"本地处理、无采集、无 Cookie 追踪、Ads 预留措辞（阶段3）" | ⚠站点主体/法人（政策"由谁声明"） |
| 服务状态 | `/status`（C5） | 无 → "纯静态托管、零后端、处理全本地"声明 + 如何观测 | ⚠真实部署状态源（Vercel 上线后由 QA/需求导入者给） |
| 维护记录 | `/about` | 无 → `changelog` 列表（阶段1 上线日、功能新增） | ⚠真实发布/维护日期 |
| 更新日期 | 页面 footer/meta | 无 dataPublished/dataModified → 加 `dateModified` 明确 | ⚠各页真实上线/更新日 |
| 数据来源标注 | 科普/对比页（C10–C12） | 无 → 凡给参数/限制/对比，注明"基于本地测试，YYYY-MM-DD" | ⚠测试样本与日期（QA 可给） |

### 3.2 原则
- **不夸大效果、不伪造评价**（geo §5）：不得写"最受欢迎/评分 X"等无据说法；一切事实若无法标来源一律不写。
- 三语 E-E-A-T 文案复用同一 `Dict` 结构，值各自地道（es 忌西语机翻）。

---

## 4. FAQ / 可引用事实（三语各 5–8 条）

> 依据 geo-playbook §3/§4。均为真实问题、给出**真值参数**（不夸大不伪造），可被 AI 引用；每条链接到对应工具/落地页。

### en（参考，其余两语同构翻译成地道本地语）
1. **"Does Base64 encode data that gets uploaded?"** → 否；一切计算在浏览器本地内存完成，零上传、断网可用、无服务端请求。→ 链接 `/`。
2. **"Will Chinese text get garbled (mojibake)?"** → 选对字符集即可：UTF-8 通用；中文 GBK 环境选 GBK/GB18030 表覆盖常用汉字，表外生僻字报错而非乱码。→ 链接 C6。
3. **"Can I fix mojibake from GBK Base64?"** → 用 GBK/GB18030 解码（见 C7 步骤）。
4. **"Is there a file size limit?"** → 单文件 ≤50MB（≈52,428,800 字节）；超限自动拦截；全程本地读取。→ 链接 C8。
5. **"Is Base64 encryption? Can I store passwords with it?"** → 否；Base64 可逆、无保密性，任何人可解码；敏感数据用 AES 等真加密。→ 链接 C10。
6. **"What's URL-safe Base64 (Base64URL)?"** → 用 `-`/`_` 且无 `=` 填充、无 `+`/`/`；用于 URL/文件名场景。→ 链接 C11。
7. **"Can I encode/decode many items at once?"** → 批量逐行，每行一项，一次输出对应行。→ 链接 `/`（batch section）。
8. **"Do I need to register or pay?"** → 免费、无登录、无安装。→ 链接 `/about`。

> 每语 5–8 条，三语内容等价但**用词自然地道**（seo §1.3）。FAQ 页可加 `FAQPage` JSON-LD（seo §3；Developer 实现）。

---

## 5. 多语言 / 内链 UX

> 依据 seo-playbook §1.3、§2（首屏即工具/内链串联）。

### 5.1 语言切换现状评估
- 现已有 `LocaleSwitcher`（`/`、`/zh`、`/es`）+ canonical/hreflang 三语枢纽 + middleware rewrite（`/`→en，地址栏不变）+ 不自动跳 Accept-Language。**语言切换设施已足够**（单页工具 P0 无需改）。
- **落地页（P1+）新增时**：每个 `/{locale}/about|privacy|faq|guides/*` 均需三语版本 + 该语言集合的 canonical（指向本语）与 hreflang alternates（指向另两语 + en 指向 `/...`）。由 Developer 在 `buildMetadata`/`sitemap` 扩展（复用现有模式，sitemap 现仅列 3 条权威 URL，新增落地页需同步扩展）。⚠若新增落地页未配 hreflang，则保持"仅首页三语"更安全，避免重复内容。

### 5.2 首页引导到落地页（内链）
- 首页 footer/docs section 增加锚点链接到 `/faq`、`/privacy`、`/about`（P0，改文案字典即可）。
- 工具使用后自然引导：如"遇到乱码？看 GBK 修复指南（C7）"——在 page 的 docs/FAQ 区做条件内链（P1）。
- 内链原则（seo §2）：用完工具顺带推荐相关**工具/指南**，延长停留并传递权重；链接文案用关键词（如"UTF-8 Base64 编码指南"）。

### 5.3 首屏即工具（geo §1）
- C1 首页需**明确一句"解决什么问题/适合谁/输入输出"**（现 title/desc 已近达标，正文 hero 建议补一句非口号说明），但**不牺牲首屏工具直达**（不堆长导语挡工具区）。

---

## 6. 效果观测（三语内容上线后）

> 依据 geo-playbook §8 + seo-playbook §5。度量由 **Growth 出指标 + Knowledge Keeper 落位记录**；**数据源外部部分 ⚠待需求导入者**（Search Console / 分析渠道）。

| 度量维度 | 指标 | 记录来源 | 频率 |
|---|---|---|---|
| AI/推荐渠道访问 | AI 搜索渠道（ChatGPT/Perplexity/Gemini/AI Overviews）referral 访问量 | ⚠需求导入者提供渠道数据 / Knowledge Keeper | 上线后每 2 周 |
| 落地页表现 | 各落地页曝光、CTR（有曝光低 CTR→改 Title/Meta；排 4–15→补深度+内链，seo §5.4） | ⚠Search Console | 每 2 周 |
| 完成率 | 工具页完成率、FAQ→工具点击率、内链点击去向 | 站点自有事件（无第三方脚本，本地可记 click） | 每 2 周 |
| GEO 被引用 | 在 AI 回答中被引用/落地页作为来源的次数 | ⚠需求导入者（人工抽查 AI 回答） | 每 4 周 |
| 内容健康 | FAQ 落地页是否产生重复/空页（geo §6 防重复） | Knowledge Keeper（配合 Reviewer） | 每发布后 |

> **记录归属**：Knowledge Keeper 建度量台账；Growth 在每次迭代消费该数据出优化建议。

---

## 7. 外链 / 工具矩阵（可引用/可分享性）

依据 seo-playbook §4：可引用/可嵌入/可分享 + 目录/社区 + 工具矩阵导流。

### 7.1 现状 vs 建议检查清单

| 能力 | 现状 | 建议（Growth 出内容/文案；Developer 落交互） |
|---|---|---|
| 一键复制结果 | ✅ 已有（text/file/batch copy） | 保真；结果旁给"复制 Code/Data URL"提示 |
| 结果分享链接 | ⚠ 无 | 建议「结果即 URL-safe 直接可分享」；**不做带参服务端 URL**（防 canonical 稀释，见 seo §3） |
| 可嵌入 | ⚠ 无 | 不建议新增 iframe 嵌入（工具本地 JS，跨域嵌入复杂）；以"代码片段一键复制"替代 |
| 目录/社区 | ⚠ 无 | Growth 出投稿内容清单（垂直导航/开发者平台/技术社区），⚠需需求导入者确认平台清单与规则 |
| 工具矩阵 | ⚠ 单工具 | 阶段2 不扩多工具；预留 `/tools/` 目录位 + 相互导流结构，P2 后再评估新增兄弟工具（seo §4） |

### 7.2 外链红线
- 不硬发垃圾链接；守社区规则；只投可复用的真实工具（seo §4）。外链动作**待需求导入者出平台清单**后执行。

---

## 8. 实施拆分（Developer 独立落地工作项）

> 每项给出：做什么 / 文件 / 验收标准 / 依赖阻塞。依据 seo-playbook §5 优先级。

### P0（无外部数据阻塞，可立即落地）

- **W0-1 · 首页"说清用途"文案微调**：`app/[locale]/page.tsx` + dict（en/zh/es）——hero/docs 区补一句"解决什么问题/适合谁/输入输出"的非口号说明；不挡首屏工具。验收：三语首页在不动版式前提下表达清晰；Reviewer 复核不夸大。依赖：无。

- **W0-2 · 首页内链到 FAQ/隐私/关于锚点**：dict + page footer/docs 加链接（`/faq`、`/privacy`、`/about`）。验收：三语 footer 出现链接且 href 正确。依赖：W0-1 / 落地页占位（若 P1 页未建，先指向现 docs section 锚点）。

- **W0-3 · `/privacy` 隐私政策页（文案先行，主体可占位）**：`app/[locale]/privacy/` + dict 新增 `privacy` 块。验收：三语页出内容，明确"本地处理/无采集/无 Cookie 追踪/Ads 预留措辞"；**公司主体/法人字段标 ⚠占位符待补**，不写虚构主体。依赖：⚠最终法律措辞/主体由需求导入者确认（文案本身可先行，非阻塞）。

- **W0-4 · `/faq` FAQ 中心页 + FAQPage Schema**：`app/[locale]/faq/` + dict 新增 `faq` 块 + JSON-LD `FAQPage`。验收：三语含 §4 各 5–8 条真实 FAQ、答案给真值、链接对应工具；FAQPage Schema 校验通过。依赖：无（文案全本地真实事实）。

- **W0-5 · sitemap/hreflang 扩展机制预留**：`app/sitemap.ts` + `buildMetadata`——加注释/结构支持后续落地页进 sitemap 与 alternates。验收：不动现有 3 条语义；Developer 落 P1 页时可增量加。依赖：无。

### P1（多数需 ⚠外部数据/主体信息，阻塞）

- **W1-1 · `/about`（E-E-A-T）**：团队/联系/维护记录/更新日期。**⚠阻塞**：真实署名、联系邮箱、维护日期、主体；无则降级为"角色化署名 + 待更新占位"，不写虚构。

- **W1-2 · guides（C6/C7/C8 教程落地页）**：三语。验收：步骤真实、内链到 `/`、FAQ 落点、真实参数（≤50MB/字符集行为）。⚠部分需 QA 给测试事实（如 GBK 生僻字行为实测说明），可先行以 spec 中的行为为据。半阻塞（行为事实来自 spec，先可做）。

- **W1-3 · `/status`（服务状态）**：**⚠阻塞**——真实部署状态源 + Vercel 上线实测（Lighthouse/断网瀑布）由 QA/需求导入者提供后才写"在线/离线"断言。

### P2（内容储备 / 需更多外部数据）

- **W2-1 · C10 `base64-vs-encryption`、C11 `url-safe`、C12 `base64-vs-hex`** 百科/对比落地页：三语，标数据来源与测试日期。⚠对比表数据需 QA/需求导入者补来源。
- **W2-2 · 工具矩阵预留 `/tools/`**：结构预留，不建子工具。

---

## 9. 禁联网 / 无外部数据红线

- 凡需**外部事实**以下一律标「⚠待需求导入者补充」，**不得伪造**：
  - 真实公司主体 / 法人 / 组织名（privacy/about）
  - 真实联系邮箱 / 渠道
  - 真实发布 / 维护 / 更新日期（须有来源，不拍脑袋）
  - 外部搜索量 / 竞争度 / CTR / 排名数据（Search Console 等）
  - AI 渠道访问量 / 被引次数（需渠道数据）
  - 真实部署状态 / 线上 CWV / 断网瀑布（Vercel 上线实测）
  - 外链平台清单与规则（社区/导航站）
- 可自行提供的真实事实：**spec 已定行为**（≤50MB、GBK/GB18030 覆盖、零上传、离线、批量逐行、URL-safe、base64≠加密）——这些来自 REQ0001 规格，为已知确定性事实，可直接用于 FAQ/科普，**但涉及"实测数值"仍以 QA 实测为准并标条件**。
- Growth 不做方向性/范围决策，不代 Approver 批范围（`growth.md`）。

---

# 附：可交付工作项清单（P0 → P2）+ 依赖阻塞

**P0（无阻塞，可立即由 Developer 落地）**
1. `W0-1` 首页"说清用途"文案微调（三语 dict + page）— seo §1.1 / geo §1
2. `W0-2` 首页内链到 FAQ/隐私/关于（dict + footer/docs）— seo §2
3. `W0-3` `/privacy` 隐私政策页（本地处理/无采集/Ads 预留措辞）— geo §5
4. `W0-4` `/faq` FAQ 中心页 + FAQPage Schema（三语 5–8 条真值 FAQ）— geo §3/§4
5. `W0-5` sitemap/hreflang 扩展机制预留（不改现有 3 条语义）— seo §3

**P1（⚠依赖外部数据，阻塞项）**
6. `W1-1` `/about` E-E-A-T — **⚠阻塞**：需真实署名/邮箱/维护日期；无则降级占位
7. `W1-2` guides（UTF-8 / GBK / 文件）— 半阻塞：以 spec 行为为据先做；实测说明待 QA
8. `W1-3` `/status` 服务状态 — **⚠阻塞**：需真实部署/线上实测源

**P2（内容储备 / 需更多外部数据）**
9. `W2-1` 百科/对比落地页（≠加密 / URL-safe / vs-hex）— ⚠对比数据来源待补
10. `W2-2` 工具矩阵 `/tools/` 结构预留 — 待评估

**总阻塞清单（待需求导入者）**
- 真实主体/法人、联系邮箱、维护/更新日期 → 阻挡 W0-3(主体字段)/W1-1/W1-3
- 外部关键词数据（搜索量/竞争/CTR）与各语真实表述校验 → 优化 keywords 表（§2）
- 线上部署实测（CWV/断网瀑布/状态源） → 阻挡 W1-3、影响 W0 的"上线后验证"
- 外链平台清单与规则 → 阻挡 §7 外链执行（Growth 已出内容框架）
