'use client';

import { LOCALES, localeSelfName, hrefFor, type Locale } from '../i18n/locales';
import { cn } from '../../lib/utils';

/**
 * LocaleSwitcher.tsx — 三语切换（本地优先，不改地址栏协议）。
 * - English→'/'、中文→'/zh'、Español→'/es'。
 * - 视觉为 category-tab：当前语言 surface-card 底 + ink 字；其余 muted 文字。
 * - 移动端仅显示短码（EN / 中文 / ES），桌面显示 native name；aria-label 始终为全名。
 */
const SHORT_LABEL: Record<Locale, string> = {
  en: 'EN',
  zh: '中文',
  es: 'ES',
};

export function LocaleSwitcher({
  currentLocale,
  label,
}: {
  currentLocale: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label} className="flex items-center gap-0.5 sm:gap-1">
      {LOCALES.map((locale) => {
        const active = locale === currentLocale;
        return (
          <a
            key={locale}
            href={hrefFor(locale)}
            aria-label={localeSelfName(locale)}
            aria-current={active ? 'true' : undefined}
            aria-disabled={active}
            className={cn(
              'rounded-md px-2 py-1.5 text-sm font-medium no-underline transition-colors',
              active
                ? 'cursor-default bg-surface-card text-ink'
                : 'text-muted-foreground hover:bg-surface-soft hover:text-ink'
            )}
          >
            <span className="sm:hidden">{SHORT_LABEL[locale]}</span>
            <span className="hidden sm:inline">{localeSelfName(locale)}</span>
          </a>
        );
      })}
    </nav>
  );
}
