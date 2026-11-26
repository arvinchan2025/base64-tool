import type { Metadata } from 'next';
import Link from 'next/link';
import { loadDictionary, buildPageMetadata } from '../../../src/i18n/t';
import { asLocale, canonicalFor, pagePathFor } from '../../../src/i18n/locales';
import { Button } from '../../../src/components/ui/Button';

/**
 * app/[locale]/privacy/page.tsx — 隐私政策页（Server Component）。
 * - 只读 dict.privacy，不 import core/codec，不接收用户输入。
 * - 视觉按 DESIGN.md：奶油画布、衬线 h1、编辑式分节（hairline 分隔）；
 *   页尾保留返回工具描边按钮与 FAQ 珊瑚文字链。
 * - "updated" 为占位内容，本次不改其文案（内容决策，排除项）。
 */

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const dict = loadDictionary(asLocale(params.locale));
  return buildPageMetadata(params.locale, {
    path: 'privacy',
    title: dict.privacy.title,
    description: dict.privacy.metaDescription,
  });
}

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  const locale = asLocale(params.locale);
  const dict = loadDictionary(locale);
  const { privacy } = dict;

  const sections = [
    {
      title: privacy.sections.localStorageTitle,
      body: privacy.sections.localStorageBody,
    },
    {
      title: privacy.sections.noCollectionTitle,
      body: privacy.sections.noCollectionBody,
    },
    {
      title: privacy.sections.noCookiesTitle,
      body: privacy.sections.noCookiesBody,
    },
    {
      title: privacy.sections.adsTitle,
      body: privacy.sections.adsBody,
    },
    {
      title: privacy.sections.contactTitle,
      body: privacy.sections.contactBody,
    },
  ];

  return (
    <main>
      <div className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6 md:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {dict.site.brandName}
        </p>
        <h1 className="mt-4 font-display text-display-lg text-ink">
          {privacy.heading}
        </h1>
        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          {privacy.updated}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
          {privacy.intro}
        </p>

        <div className="mt-10 border-t border-hairline">
          {sections.map(({ title, body }, i) => (
            <section
              key={`privacy-${i}`}
              className="border-b border-hairline py-8"
            >
              <h2 className="font-display text-[22px] font-normal leading-snug tracking-[-0.01em] text-ink md:text-2xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body md:text-base">
                {body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button variant="outline" asChild>
            <Link href={canonicalFor(locale)}>{dict.faq.backToTool}</Link>
          </Button>
          <a
            href={pagePathFor(locale, 'faq')}
            className="text-sm font-medium text-primary-active underline-offset-4 transition-colors hover:underline dark:text-primary"
          >
            {dict.crossLinks.faq}
          </a>
        </div>
      </div>
    </main>
  );
}
