import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { ThemeToggle } from '../../src/components/ThemeToggle';
import { LocaleSwitcher } from '../../src/components/LocaleSwitcher';
import { AllToolsMenu } from '../../src/components/AllToolsMenu';
import { BrandMark } from '../../src/components/BrandMark';
import { loadDictionary, jsonLdFor, buildMetadata, t } from '../../src/i18n/t';
import {
  langAttr,
  asLocale,
  canonicalFor,
  pagePathFor,
  type Locale,
} from '../../src/i18n/locales';
import '../globals.css';

/**
 * app/[locale]/layout.tsx — 唯一根布局（Server Component）。
 * - 承载 <html lang={langAttr(locale)} suppressHydrationWarning>。
 * - generateMetadata：title/description、canonical、hreflang、openGraph（不变）。
 * - 内联 SoftwareApplication JSON-LD（本地化）。
 * - 视觉按 DESIGN.md：
 *   顶部 64px 奶油导航（spike mark + 衬线字标 + 全部工具 / 语言 / 主题）；
 *   页脚为深暖色块（永随深色），承载字标、说明、FAQ/隐私与规划中工具。
 * - 零外部字体/CDN：字标与标题使用本地系统衬线栈。
 * - 不 import core/codec，不触用户数据。
 */

export const dynamicParams = false;

export function generateStaticParams(): { locale: Locale }[] {
  return [{ locale: 'en' }, { locale: 'zh' }, { locale: 'es' }];
}

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  return buildMetadata(params.locale);
}

export default function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const locale = asLocale(params.locale);
  const dict = loadDictionary(locale);
  const jsonLd = jsonLdFor(dict, locale);
  return (
    <html lang={langAttr(locale)} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* 零网络：无任何外部 CDN / 脚本 / 字体引用。Schema 为内联零外部引用。 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* 奶油顶栏：64px（小屏可换行，避免拥挤） */}
          <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur">
            <div className="mx-auto flex min-h-16 w-full max-w-content flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2 md:h-16 md:flex-nowrap md:px-6 md:py-0">
              <a
                href={canonicalFor(locale)}
                aria-label={dict.nav.homeAria}
                className="flex min-w-0 items-center gap-2.5 no-underline"
              >
                <BrandMark className="h-5 w-5 shrink-0 text-ink" />
                <span className="truncate font-display text-[20px] font-normal leading-none tracking-[-0.02em] text-ink md:text-[23px]">
                  {dict.site.suiteName}
                </span>
              </a>
              <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
                <AllToolsMenu
                  label={dict.nav.allTools}
                  activeTool={dict.hero.title}
                  comingSoon={dict.relatedTools.comingSoon}
                  planned={dict.relatedTools.list}
                />
                <span
                  className="mx-1 hidden h-5 w-px bg-hairline sm:block"
                  aria-hidden="true"
                />
                <LocaleSwitcher
                  currentLocale={locale}
                  label={dict.langSwitcher.label}
                />
                <ThemeToggle dict={dict} />
              </div>
            </div>
          </header>

          {children}

          {/* 深暖色页脚（DESIGN.md footer：永不反转） */}
          <footer className="bg-footer text-on-dark-soft">
            <div className="mx-auto w-full max-w-content px-4 py-12 md:px-6 md:py-16">
              <div className="grid gap-10 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="flex items-center gap-2.5 text-on-dark">
                    <BrandMark className="h-5 w-5" />
                    <span className="font-display text-[22px] font-normal leading-none tracking-[-0.01em]">
                      {dict.site.suiteName}
                    </span>
                  </p>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-dark-soft">
                    {dict.site.brandTagline}
                  </p>
                </div>

                <nav
                  aria-label={dict.footer.linksTitle}
                  className="md:col-span-3"
                >
                  <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-soft">
                    {dict.footer.linksTitle}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    <li>
                      <a
                        href={pagePathFor(locale, 'faq')}
                        className="text-sm text-on-dark transition-colors hover:text-primary"
                      >
                        {dict.footer.links.faq}
                      </a>
                    </li>
                    <li>
                      <a
                        href={pagePathFor(locale, 'privacy')}
                        className="text-sm text-on-dark transition-colors hover:text-primary"
                      >
                        {dict.footer.links.privacy}
                      </a>
                    </li>
                  </ul>
                </nav>

                <div className="md:col-span-4">
                  <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-soft">
                    {dict.relatedTools.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {dict.relatedTools.list.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-3 text-sm text-on-dark-soft"
                      >
                        <span>{item.name}</span>
                        <span className="shrink-0 rounded-full bg-on-dark/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-on-dark-soft">
                          {dict.relatedTools.comingSoon}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-12 border-t border-on-dark/10 pt-6">
                <p className="text-xs text-on-dark-soft">
                  {t(dict, 'footer.copyright', {
                    year: new Date().getFullYear(),
                    brand: dict.site.brandName,
                  })}
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
