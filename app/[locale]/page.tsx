import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import ToolViewClient from '../../src/components/ToolViewClient';
import { loadDictionary } from '../../src/i18n/t';
import { asLocale, pagePathFor } from '../../src/i18n/locales';

/**
 * app/[locale]/page.tsx — Server Component。
 * - 读 params.locale → loadDictionary → hero + <ToolViewClient dict={dict} /> + 珊瑚 CTA。
 * - 不 import core/codec，不接收/处理用户输入；全部计算在 ToolViewClient（客户端）。
 * - 首屏 DOM 次序保持 h1 → purpose → 工具：h1 与 purpose 在此（Server）渲染。
 * - 视觉按 DESIGN.md：奶油画布 + 衬线大标题 + 零上传 hairline 徽章；
 *   工具本体紧接 hero，页尾以珊瑚 callout（奶油反色按钮）收束。
 */
export default function Page({ params }: { params: { locale: string } }) {
  const locale = asLocale(params.locale);
  const dict = loadDictionary(locale);
  return (
    <main>
      {/* Hero：编辑式排印，工具紧随其后 */}
      <section aria-label={dict.hero.sectionAria}>
        <div className="mx-auto w-full max-w-content px-4 pb-10 pt-12 md:px-6 md:pb-14 md:pt-20">
          <div className="grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="max-w-3xl font-display text-display-xl text-ink">
                {dict.hero.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-body md:text-lg">
                {dict.hero.purpose}
              </p>
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
                <ShieldCheck
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <span>{dict.hero.badge}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 工具工作台 */}
      <div className="mx-auto w-full max-w-content px-4 pb-16 md:px-6 md:pb-24">
        <ToolViewClient dict={dict} />
      </div>

      {/* 珊瑚 CTA band：本地优先 / 零上传，引导至 FAQ */}
      <section aria-labelledby="cta-title">
        <div className="mx-auto w-full max-w-content px-4 pb-16 md:px-6 md:pb-24">
          <div className="rounded-lg bg-primary px-6 py-12 text-primary-foreground md:px-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <span className="inline-flex rounded-full bg-cream px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cream-ink">
                  {dict.site.brandName}
                </span>
                <h2
                  id="cta-title"
                  className="mt-4 max-w-2xl font-display text-display-sm md:text-display-md"
                >
                  {dict.alerts.secureTitle}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground md:text-base">
                  {dict.alerts.secureDesc}
                </p>
              </div>
              <div className="md:col-span-4 md:flex md:justify-end">
                <Link
                  href={pagePathFor(locale, 'faq')}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-cream px-5 text-sm font-medium text-cream-ink transition-colors hover:bg-cream/90 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-cream/50"
                >
                  {dict.footer.links.faq}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
