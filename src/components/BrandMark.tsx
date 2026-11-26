/**
 * BrandMark.tsx — 四向放射状品牌符号（DESIGN.md 的 spike-mark 语汇）。
 * 纯内联 SVG：无外部资源、随 currentColor 着色。
 * 用作字标前缀时通常为装饰元素（aria-hidden），由相邻文字提供名称。
 */
export function BrandMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <path d="M12 1.4c.5 0 .94.34 1.07.82l1.5 5.45a1.4 1.4 0 0 0 .96.97l5.47 1.5a1.1 1.1 0 0 1 0 2.12l-5.47 1.5a1.4 1.4 0 0 0-.96.97l-1.5 5.45a1.1 1.1 0 0 1-2.14 0l-1.5-5.45a1.4 1.4 0 0 0-.96-.97l-5.47-1.5a1.1 1.1 0 0 1 0-2.12l5.47-1.5a1.4 1.4 0 0 0 .96-.97l1.5-5.45c.13-.48.57-.82 1.07-.82Z" />
    </svg>
  );
}
