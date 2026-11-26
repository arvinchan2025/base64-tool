/**
 * t.ts — 字典加载、插值、JSON-LD 与 metadata 生成工具。
 *
 * - loadDictionary(locale): 服务端按 locale 选字典（Server Components / middleware 友好）。
 * - t(dict, path, vars): 按点路径取值并做 {var} 插值。
 * - jsonLdFor(dict, locale): SoftwareApplication 结构化数据（本地化）。
 * - buildMetadata(locale): 组装 Next Metadata（title/description/canonical/hreflang/openGraph）。
 */
import type { Metadata } from 'next';
import type { Locale } from './locales';
import { canonicalFor, langAttr, asLocale, pagePathFor } from './locales';
import type { Dict } from './dictionaries/en';
import en from './dictionaries/en';
import zh from './dictionaries/zh';
import es from './dictionaries/es';

/** https 占位域名（部署后替换为真实域名）。 */
export const SITE_URL = 'https://base64.example.com';

const dictionaries: Record<Locale, Dict> = { en, zh, es };

export function loadDictionary(locale: Locale): Dict {
  return dictionaries[locale] ?? en;
}

type UnknownRecord = Record<string, unknown>;

function lookup(dict: UnknownRecord, steps: string[]): unknown {
  let cur: unknown = dict;
  for (const key of steps) {
    if (cur && typeof cur === 'object' && key in (cur as UnknownRecord)) {
      cur = (cur as UnknownRecord)[key];
    } else {
      return undefined;
    }
  }
  return cur;
}

/**
 * 按点路径取字典值，并将 `{var}` 替换为 vars 中的值。
 * 例：t(dict, 'textStatus.encodeSuccess', { charset: 'UTF-8', extra: '' })
 */
export function t(
  dict: Dict,
  path: string,
  vars?: Record<string, string | number>
): string {
  const steps = path.split('.');
  const raw = lookup(dict as unknown as UnknownRecord, steps);
  if (typeof raw !== 'string') {
    // 开发期提示缺失 key；生产回退空串避免崩溃。
    return '';
  }
  if (!vars || typeof vars !== 'object') return raw;
  return raw.replace(/\{(\w+)\}/g, (match, name) => {
    const value = vars[name];
    return value === undefined || value === null ? match : String(value);
  });
}

interface JsonLdOffer {
  '@type': 'Offer';
  price: string;
  priceCurrency: string;
}

export function jsonLdFor(dict: Dict, locale: Locale) {
  const plural = locale === 'es' ? 'es' : locale === 'zh' ? '' : 's';
  const featureList: string[] =
    plural === 'es'
      ? [
          'Codificación/decodificación local bidireccional',
          'Cero subida',
          'Chino sin caracteres rotos',
          'Procesamiento por lotes',
          'Soporte de archivos',
          'URL-safe',
        ]
      : plural === ''
        ? [
            '本地双向编解码',
            '零上传',
            '中文不乱码',
            '批量逐行',
            '文件支持',
            'URL-safe',
          ]
        : [
            'Local bidirectional encode/decode',
            'Zero upload',
            'Chinese without mojibake',
            'Batch per-line',
            'File support',
            'URL-safe',
          ];

  const ld: {
    '@context': string;
    '@type': string;
    name: string;
    description: string;
    applicationCategory: string;
    operatingSystem: string;
    offers: JsonLdOffer;
    featureList: string[];
    url: string;
    inLanguage: string;
  } = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: dict.site.brandName,
    description: dict.site.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
    },
    featureList,
    url: `${SITE_URL}${canonicalFor(locale)}`,
    inLanguage: langAttr(locale),
  };
  return ld;
}

export function buildMetadata(localeInput: string | undefined): Metadata {
  const locale = asLocale(localeInput);
  const dict = loadDictionary(locale);
  const canonicalPath = canonicalFor(locale);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: dict.site.title,
    description: dict.site.description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: SITE_URL + '/',
        'x-default': SITE_URL + '/',
        zh: SITE_URL + '/zh',
        es: SITE_URL + '/es',
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: dict.site.ogTitle,
      description: dict.site.ogDescription,
      locale: langAttr(locale),
    },
  };
}

/**
 * 落地页 metadata 生成（faq/privacy 等）。
 *
 * - `buildMetadata`（首页）语义保持不变，本函数专供落地页覆盖根 layout 的首页 metadata。
 * - opts.path 为相对路径（如 'faq'）；canonical 规则：en → '/{path}'，zh → '/zh/{path}'，es → '/es/{path}'。
 * - hreflang alternates：三语同规则（en → '/{path}'，zh → '/zh/{path}'，es → '/es/{path}'）+ x-default 指向 en。
 * - 页面级 generateMetadata 优先于根 layout 级，故落地页 title/description/canonical/hreflang
 *   以其自身为准；SoftwareApplication JSON-LD 仍由根 layout 输出，互不冲突。
 */
export function buildPageMetadata(
  localeInput: string | undefined,
  opts: {
    path: string;
    title: string;
    description: string;
    ogTitle?: string;
    ogDescription?: string;
  }
): Metadata {
  const locale = asLocale(localeInput);
  const canonicalUrl = `${SITE_URL}${pagePathFor(locale, opts.path)}`;

  const languages: Record<string, string> = {
    en: `${SITE_URL}/${opts.path}`,
    'x-default': `${SITE_URL}/${opts.path}`,
    zh: `${SITE_URL}/zh/${opts.path}`,
    es: `${SITE_URL}/es/${opts.path}`,
  };

  return {
    title: opts.title,
    description: opts.description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: opts.ogTitle ?? opts.title,
      description: opts.ogDescription ?? opts.description,
      locale: langAttr(locale),
      siteName: 'Base64 Toolbox',
    },
  };
}
