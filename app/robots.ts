import type { MetadataRoute } from 'next';

/** https 占位域名（部署后替换为真实域名）。 */
const SITE_URL = 'https://base64.example.com';

/**
 * app/robots.ts — 由 Next.js App Router 生成 robots.txt。
 * Allow 全部 + 指向 sitemap。Server 侧生成，不触用户数据。
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
