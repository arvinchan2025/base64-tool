import type { MetadataRoute } from 'next';

/** https 占位域名（部署后替换为真实域名）。 */
const SITE_URL = 'https://base64.example.com';

/**
 * 落地页相对路径清单（扩展机制预留）。
 * 每个落地页会为三语各生成一条权威 URL，并带三语 + x-default hreflang alternates。
 * 新增落地页（如 about）只需在此追加路径并保证 app/[locale]/<path>/ 存在即可。
 */
const LANDING_PAGES = ['faq', 'privacy'] as const;

/**
 * multiling alternates（languages）：
 * en → '/{path}'（默认语言走根），zh → '/zh/{path}'，es → '/es/{path}'。
 */
function alternatesFor(path: string): Record<string, string> {
  return {
    en: `${SITE_URL}/${path}`,
    'x-default': `${SITE_URL}/${path}`,
    zh: `${SITE_URL}/zh/${path}`,
    es: `${SITE_URL}/es/${path}`,
  };
}

/**
 * app/sitemap.ts — 生成 sitemap（urlset）。
 * 多语言：首页只列三条权威 URL —— `/`（en，canonical）、`/zh`、`/es`；不列 `/en`
 * （`/en` 与 `/` 同内容、canonical 指向 `/`，避免 SEO 重复）。
 * 其后追加各落地页（faq/privacy）的三语权威 URL。全部带 hreflang alternates。
 * Server 侧生成，不触用户数据。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // 首页三条权威 URL —— 语义保持完全不变。
  const home: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/`,
          'x-default': `${SITE_URL}/`,
          zh: `${SITE_URL}/zh`,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/zh`,
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/`,
          'x-default': `${SITE_URL}/`,
          zh: `${SITE_URL}/zh`,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/es`,
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/`,
          'x-default': `${SITE_URL}/`,
          zh: `${SITE_URL}/zh`,
          es: `${SITE_URL}/es`,
        },
      },
    },
  ];

  // 落地页动态生成 —— 每页三语权威 URL。
  const landing: MetadataRoute.Sitemap = LANDING_PAGES.flatMap((path) =>
    (['en', 'zh', 'es'] as const).map((locale) => ({
      url: `${SITE_URL}${locale === 'en' ? '' : `/${locale}`}/${path}`,
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: { languages: alternatesFor(path) },
    }))
  );

  return [...home, ...landing];
}
