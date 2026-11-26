'use client';

/**
 * RelatedTools.tsx — 关联工具矩阵（connector-tile 语汇）。
 *
 * - 规划中工具一律不渲染 `<a href>`（防 404 死链），
 *   用 `<div role="button" aria-disabled tabIndex={-1}>` + 「规划中」pill。
 * - 画布底 + hairline 边 + 12px 圆角；标题 16/500，描述 13px muted。
 * - 文案由父组件经 props 传入已翻译字符串（最小客户端 bundle）。
 */
export interface RelatedToolItem {
  name: string;
  desc: string;
}

export interface RelatedToolsProps {
  title: string;
  comingSoon: string;
  list: RelatedToolItem[];
}

export function RelatedTools({ title, comingSoon, list }: RelatedToolsProps) {
  return (
    <section aria-labelledby="related-tools-title">
      <h2
        id="related-tools-title"
        className="font-display text-[26px] font-normal leading-tight tracking-[-0.015em] text-ink md:text-[28px]"
      >
        {title}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((item) => (
          <div
            key={item.name}
            role="button"
            aria-disabled="true"
            tabIndex={-1}
            className="flex cursor-not-allowed flex-col rounded-lg border border-hairline bg-canvas p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-medium leading-snug text-muted-foreground">
                {item.name}
              </h3>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-surface-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {comingSoon}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
