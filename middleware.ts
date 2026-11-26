import { NextRequest, NextResponse } from 'next/server';

/**
 * middleware.ts（项目根）— i18n locale 注入（rewrite 方案，非 308 跳转）。
 *
 * 位置说明：本工程 app/ 位于项目根（非 src/app），Next.js 只在此情形下发现
 * 项目根的 middleware.ts（而非 src/middleware.ts），故本文件放在根（见 ADR-0003）。
 *
 * - 首段已是 en|zh|es → NextResponse.next() 放行（不读 Accept-Language，不自动跳转）。
 * - 其余（含 '/' 与未知路径）→ 内部 rewrite 到 /en...，外部浏览器 URL 不变。
 *   仅路由内部在 app/[locale]/ 下解析（/ 走 en）。
 * - '/en' 与 '/' 同页、canonical → '/'（见 ADR-0003）。
 * - 零网络、零用户数据；不触碰 codec/core。
 *
 * config.matcher 负责排除 _next/、robots.txt、sitemap.xml、.well-known/
 * 与带扩展名静态/媒体文件，因此这些请求根本不进 middleware。
 */

const LOCALE_FIRST = /^\/(en|zh|es)(\/|$)/;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 首段已是 locale → 直接放行（en/zh/es 页本身；不按 Accept-Language 自动跳）
  if (LOCALE_FIRST.test(pathname)) {
    return NextResponse.next();
  }

  // 其余（含 '/'）→ 内部 rewrite 到 /en…，浏览器地址栏 URL 保持不变
  const url = req.nextUrl.clone();
  url.pathname = pathname === '/' ? `/en` : `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // 匹配除 _next/、robots.txt、sitemap.xml、.well-known/、带扩展名静态文件外的一切
    '/((?!_next/|robots\\.txt|sitemap\\.xml|\\.well-known/|.*\\.(?:ico|png|jpg|jpeg|gif|svg|webp|avif|css|js|mjs|json|txt|xml|map|woff2?|ttf|eot|otf|mp4|webm|mp3|pdf)$).*)',
  ],
};
