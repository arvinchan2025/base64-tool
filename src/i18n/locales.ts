/**
 * locales.ts — i18n 语言常量与工具函数（纯函数，Server/Client 通用）。
 *
 * 三语：en（默认）/ zh / es。
 * - `/` 默认 en（地址栏不变）；`/en` 与 `/` 同内容，canonical → `/`。
 * - `/zh`、`/es` 走对应语言。
 * - 不按 Accept-Language 自动跳（由 middleware 保证）。
 */
export type Locale = 'en' | 'zh' | 'es';

export const LOCALES: readonly Locale[] = ['en', 'zh', 'es'] as const;

export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'en' || value === 'zh' || value === 'es';
}

export function asLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** `<html lang>` 属性：zh → zh-CN，en/es 用自身。 */
export function langAttr(locale: Locale): string {
  if (locale === 'zh') return 'zh-CN';
  return locale;
}

/** canonical 相对路径：en → '/', zh → '/zh', es → '/es'。 */
export function canonicalFor(locale: Locale): string {
  if (locale === 'en') return '/';
  return `/${locale}`;
}

/** 各语言 native 自名，用于 LocaleSwitcher 展示。 */
export function localeSelfName(locale: Locale): string {
  if (locale === 'zh') return '中文';
  if (locale === 'es') return 'Español';
  return 'English';
}

/** LocaleSwitcher 跳转的 href（en → '/'，其余 → /locale）。 */
export function hrefFor(locale: Locale): string {
  if (locale === 'en') return '/';
  return `/${locale}`;
}

/**
 * 落地页（如 faq/privacy）在指定语言下的相对权威路径。
 * en → '/{path}'，zh/es → '/{locale}/{path}'。
 * 例：pagePathFor('en', 'faq') → '/faq'；pagePathFor('zh', 'faq') → '/zh/faq'。
 * 与 canonicalFor 一致：en 走根，其余带语言前缀。
 */
export function pagePathFor(locale: Locale, path: string): string {
  if (locale === 'en') return `/${path}`;
  return `/${locale}/${path}`;
}
