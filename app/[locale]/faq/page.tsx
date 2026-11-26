import type { Metadata } from 'next';
import Link from 'next/link';
import { loadDictionary, buildPageMetadata } from '../../../src/i18n/t';
import { asLocale, canonicalFor, pagePathFor } from '../../../src/i18n/locales';
import { Button } from '../../../src/components/ui/Button';

/**
 * app/[locale]/faq/page.tsx — FAQ 中心页（Server Component）+ FAQPage JSON-LD。
 * - 只读 dict.faq，不 import core/codec，不接收用户输入。
 * - 视觉按 DESIGN.md：奶油画布、衬线 h1、编辑式问答列表（hairline 分隔），
 *   顶部锚点导航使用奶油卡片；互链与返回按钮延续珊瑚文字链 / 描边按钮语汇。
 * - canonical + hreflang 采用 buildPageMetadata；SoftwareApplication JSON-LD 仍由根 layout 输出。
 */

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const dict = loadDictionary(asLocale(params.locale));
  return buildPageMetadata(params.locale, {
    path: 'faq',
    title: dict.faq.title,
    description: dict.faq.metaDescription,
  });
}

export default function FaqPage({ params }: { params: { locale: string } }) {
  const locale = asLocale(params.locale);
  const dict = loadDictionary(locale);
  const { faq } = dict;

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };

  return (
    <main>
      {/* FAQPage 结构化数据（本地化，纯 spec 事实，服务端直出） */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <div className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6 md:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {dict.site.brandName}
        </p>
        <h1 className="mt-4 font-display text-display-lg text-ink">
          {faq.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
          {faq.intro}
        </p>

        {/* 轻量跳转锚点：奶油卡片 + 两栏问题索引 */}
        <nav
          aria-label={faq.heading}
          className="mt-10 rounded-lg bg-surface-card p-6 md:p-8"
        >
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {faq.questions.map(({ q }, i) => (
              <li key={`anchor-${i}`}>
                <a
                  href={`#faq-${i}`}
                  className="inline-block py-1 text-sm leading-relaxed text-body underline-offset-4 transition-colors hover:text-primary-active hover:underline dark:hover:text-primary"
                >
                  {q}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 编辑式问答列表：hairline 分隔，避免卡片堆叠 */}
        <div className="mt-10 border-t border-hairline">
          {faq.questions.map(({ q, a }, i) => (
            <section
              key={`faq-${i}`}
              id={`faq-${i}`}
              className="scroll-mt-24 border-b border-hairline py-8"
            >
              <h2 className="font-display text-[22px] font-normal leading-snug tracking-[-0.01em] text-ink md:text-2xl">
                {q}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body md:text-base">
                {a}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button variant="outline" asChild>
            <Link href={canonicalFor(locale)}>{faq.backToTool}</Link>
          </Button>
          <a
            href={pagePathFor(locale, 'privacy')}
            className="text-sm font-medium text-primary-active underline-offset-4 transition-colors hover:underline dark:text-primary"
          >
            {dict.crossLinks.privacy}
          </a>
        </div>
      </div>
    </main>
  );
}
