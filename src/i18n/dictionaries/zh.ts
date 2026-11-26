/**
 * dictionaries/zh.ts — 中文（简体）字典，结构同 `Dict`。
 */
import type { Dict } from './en';

const dict: Dict = {
  site: {
    title: 'Base64 在线工具 — 本地优先、零上传、免费',
    description:
      '本地优先的 Base64 编解码工具：双向（编码、解码同页）、中文不乱码（UTF-8/GBK/GB18030）、批量逐行、文件支持、URL-safe。所有计算在浏览器本地完成，零上传、断网可用、无需登录免费。',
    ogTitle: 'Base64 在线工具 — 本地优先、零上传、免费',
    ogDescription:
      '双向、中文不乱码、批量、文件、URL-safe 的 Base64 编解码在线工具；所有计算在浏览器本地完成，零上传。',
    brandName: 'Base64 工具简',
    suiteName: 'DevToolbox',
    brandTagline: '本地优先 · 零上传 · 中文不乱码 · 免费无登录',
  },
  nav: {
    homeAria: 'Base64 工具首页',
    allTools: '全部工具',
  },
  langSwitcher: {
    label: '切换语言',
  },
  hero: {
    sectionAria: 'Base64 在线编解码工具',
    title: 'Base64 在线编解码工具',
    badge: '100% 本地 · 零上传 · 上限 50MB',
    purpose:
      '文本、批量、URL-safe 编解码与 ≤50MB 文件，全部在浏览器本地处理，什么都不上传。',
  },
  alerts: {
    secureTitle: '你的数据不会离开本机',
    secureDesc:
      '所有编解码都在浏览器本地内存中完成，零上传、不联网、可断网使用。敏感配置、令牌、图片请放心处理。',
    notEncryptionTitle: 'Base64 不是加密',
    notEncryptionDesc:
      'Base64 只是编码格式，不提供任何保密性，任何人都能解码。请勿用它保护真正的机密数据。',
  },
  settings: {
    sectionTitle: '全局设置',
    charsetLabel: '字符集',
    charsetAria: '字符集',
    gbkOption: 'GBK / GB18030（中文常用）',
    urlSafeAria: 'URL-safe',
    urlSafeLabel: 'URL-safe（Base64URL：`-`/`_`，去 `=`）',
  },
  charset: {
    utf8: 'UTF-8',
    gbk: 'GBK / GB18030（中文常用）',
    ascii: 'ASCII',
  },
  text: {
    sectionTitle: '文本编解码',
    inputLabel: '原文 / 待解码内容',
    outputLabel: '输出结果',
    inputPlaceholder:
      '在此输入要编码为 Base64 的文本，或粘贴要解码的 Base64 内容……',
    outputPlaceholder: '结果将显示在这里……',
    encodeBtn: '编码 → Base64',
    decodeBtn: '解码 ← 原文',
    clearBtn: '清空',
    copyBtn: '复制结果',
    swapBtn: '⇄ 对调（快捷往返）',
    sampleBtn: '示例',
    sampleText: '你好，Base64！',
    charsAndBytes: '{chars} 字符 · {bytes} B',
  },
  textStatus: {
    encodeSuccess: '编码成功（{charset}{extra}）。',
    decodeSuccess: '解码成功（{charset}）。',
    nothingToCopy: '没有可复制的结果。',
    copied: '已复制到剪贴板。',
    copyFailed: '复制失败，请手动选择复制。',
  },
  batch: {
    sectionTitle: '批量逐行',
    inputLabel: '逐行输入（每行一条）',
    outputLabel: '逐行输出（一一对应）',
    inputPlaceholder: '第一行\n第二行\n第三行',
    outputPlaceholder: '结果将按行一一对应显示……',
    encodeBtn: '批量编码',
    decodeBtn: '批量解码',
  },
  batchStatus: {
    encodeDir: '编码',
    decodeDir: '解码',
    done: '批量{dir}完成，共 {count} 行。',
    lineError: '第 {line} 行：{msg}',
    failSeparator: '；',
    failed: '{count} 行失败：{detail}',
  },
  file: {
    sectionTitle: '文件（图片/文档）编码为 Base64',
    sectionDesc:
      '文件在本地转为 Base64，不上传任何服务器。单文件上限 50MB，超出将自动拦截。',
    convertBtn: '转换为 Base64',
    outputLabel: '文件 Base64 数据（Data URL）',
    copyBtn: '复制',
    downloadBtn: '下载还原文件',
    selected: '已选择：{name}（{size} KB）。',
    converting: '正在本地读取文件…',
    converted: '转换完成（本地内存操作，未上传）。文件大小 {size} KB。',
    copied: '已复制文件 Base64 数据。',
    copyFailed: '复制失败，请手动选择复制。',
    downloadTriggered: '已触发下载：{name}',
    blobNotSupported: '当前浏览器不支持 Blob 下载。',
    dropzone: {
      title: '点击选择或拖拽文件到此处',
      hint: '上限 50MB · 本地处理（零上传）',
    },
    outputFormat: {
      base64: 'Base64',
      dataUri: 'Data URI',
    },
  },
  relatedTools: {
    title: '关联工具',
    comingSoon: '规划中',
    list: [
      {
        name: 'URL 编码/解码',
        desc: '安全地对 URL 进行编码或解码',
      },
      {
        name: 'JSON 格式化与校验',
        desc: '美化、校验并压缩 JSON',
      },
      {
        name: 'JWT 解码',
        desc: '查看 JWT 的头部与载荷',
      },
      {
        name: 'SVG/WebP 优化',
        desc: '压缩并优化图片文件',
      },
    ],
  },
  docs: {
    sectionTitle: '使用说明与隐私',
    notEncryptionTitle: 'Base64 是编码，不是加密',
    notEncryptionBody:
      'Base64 将二进制或文本转换为可打印字符形式，方便在网络与文本协议中传输。它完全可逆，不提供任何保密性。真正需要保密的数据请使用合适的加密算法（如 AES）。',
    localFirstTitle: '本地优先、零上传',
    localFirstBody:
      '本工具所有计算均在浏览器本地内存完成，没有后端服务器，不发送任何网络请求，断网可正常使用，无需登录、免费、无需安装。',
    charsetTitle: '字符集',
    utf8Desc: '现代通用编码，支持所有文字与表情符号。',
    gbkDesc:
      '中文环境常用，覆盖常用汉字与 GBK 常用区；超出内置表的冷僻字会如实报错，不会生成乱码。',
    asciiDesc: '仅 7 位字符，中文等非 ASCII 字符无法表示。',
  },
  aria: {
    copyText: '复制到剪贴板',
  },
  footer: {
    copyright: '© {year} DevToolbox · {brand}',
    linksTitle: '更多',
    links: {
      faq: '常见问题',
      privacy: '隐私政策',
    },
  },
  privacy: {
    title: '隐私政策 — Base64 工具简',
    metaDescription:
      'Base64 工具简完全在浏览器内运行：本地处理、零数据采集、无 Cookie 追踪、无第三方广告脚本。',
    heading: '隐私政策',
    updated: '本政策用于描述当前站点的实际行为。（⚠占位待补 —— 具体生效日期与主体待需求导入者确认。）',
    intro:
      '本隐私政策说明站点的维护者在您使用 Base64 工具简时如何处理您的数据。简言之：一切都在您的设备本地处理，我们不做任何采集。',
    sections: {
      localStorageTitle: '本地处理',
      localStorageBody:
        '所有编解码均在浏览器本地内存中完成。本工具不向任何服务器发送请求，可断网使用，您的输入、输出或文件副本都不会离开您的设备。',
      noCollectionTitle: '零数据采集',
      noCollectionBody:
        '我们不上传、不存储、不记录、也不以任何方式收集您处理的文本、文件或配置。本工具背后没有后端服务器，因此也不存在可供我们接收的内容。',
      noCookiesTitle: '无 Cookie 追踪',
      noCookiesBody:
        '本工具不设置任何追踪型 Cookie，不使用任何分析或设备指纹脚本。浏览器仅可能保留浅色/深色主题所需的常规外观偏好。',
      adsTitle: '广告',
      adsBody:
        '当前站点不引入任何第三方广告或分析脚本。若未来引入第三方服务，将在此更新本政策。',
      contactTitle: '政策发布主体',
      contactBody:
        '本政策由站点的维护者发布。（⚠占位待补 —— 具体主体或联系方式待需求导入者确认。）',
    },
  },
  faq: {
    title: '常见问题 — Base64 工具简',
    metaDescription:
      '关于 Base64 工具简的常见问题：是否会上传数据、中文如何不乱码、文件大小限制、Base64 是否为加密、URL-safe Base64、批量模式与是否需要注册。',
    heading: '常见问题',
    intro: '关于本工具实际工作方式的常见问题解答，所有内容均描述工具真实、可验证的行为。',
    questions: [
      {
        q: '工具会上传我的数据吗？',
        a: '不会。所有编解码都在浏览器本地内存中完成：零上传、无服务端请求、可完全断网使用。您的文本与文件不会离开您的设备。',
      },
      {
        q: '中文会乱码吗？',
        a: '选对字符集就不会。UTF-8 是通用默认，覆盖中文良好；若来自中文 GBK 环境，请选择 GBK/GB18030，覆盖常用汉字。超出内置表的冷僻字会给出明确报错而非乱码。',
      },
      {
        q: '能修复已乱码的 GBK Base64 吗？',
        a: '可以。若原文来自 GBK 环境，用 GBK/GB18030 字符集重新解码即可还原；若来自 UTF-8 环境则用 UTF-8 解码。选对匹配的字符集即可恢复。',
      },
      {
        q: '文件大小限制是多少？',
        a: '一次一个文件，上限 50MB（约 52,428,800 字节），超出在选择时即自动拦截。文件全程本地读取。',
      },
      {
        q: 'Base64 是加密吗？能用来存密码吗？',
        a: '不是。Base64 是可逆的编码格式，不提供任何保密性——任何人都能解码。请勿用它保护机密，应改用合适的加密算法（如 AES）。',
      },
      {
        q: '什么是 URL-safe Base64（Base64URL）？',
        a: '一种变体：用“-”“_”替代“+”“/”，并去掉“=”填充，输出可直接用于 URL 与文件名。在工具中勾选 URL-safe 即可启用。',
      },
      {
        q: '能一次编解码多条吗？',
        a: '可以。使用批量逐行模式：每行放一条，工具为每一行输出对应的结果。',
      },
      {
        q: '需要注册或付费吗？',
        a: '不需要。本工具免费、无需登录或账号、无需安装，打开页面即可使用。',
      },
    ],
    backToTool: '返回工具',
  },
  crossLinks: {
    faq: '另见：常见问题',
    privacy: '另见：隐私政策',
  },
  theme: {
    auto: '主题：自动',
    switchLight: '切换为浅色',
    switchDark: '切换为深色',
  },
};

export default dict;
