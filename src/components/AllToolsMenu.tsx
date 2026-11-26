'use client';

import * as React from 'react';
import { ChevronDown, Check, LayoutGrid } from 'lucide-react';
import type { RelatedToolItem } from './RelatedTools';

/**
 * AllToolsMenu.tsx — 套件「全部工具」下拉。
 *
 * - 顶部导航文字链（nav-link）+ 自制 popover（画布底 + hairline + 柔和浮层阴影）。
 * - 当前工具高亮（surface-card 底 + 珊瑚 Check）；规划中工具 disabled +
 *   「规划中」pill，不渲染 <a href>（防 404 死链）。
 * - 移动端折叠为网格图标按钮（aria-label 保留完整名称）。
 * - 文案由 Server 父组件经 props 传入，避免整本字典进客户端 bundle。
 */
export interface AllToolsMenuProps {
  label: string;
  activeTool: string;
  comingSoon: string;
  planned: RelatedToolItem[];
}

export function AllToolsMenu({
  label,
  activeTool,
  comingSoon,
  planned,
}: AllToolsMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent | TouchEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
      >
        <LayoutGrid className="h-4 w-4 sm:hidden" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
        <ChevronDown
          className={
            'hidden h-4 w-4 text-muted-foreground transition-transform duration-150 sm:block ' +
            (open ? 'rotate-180' : '')
          }
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-72 rounded-lg border border-hairline bg-canvas p-2 shadow-pop"
        >
          <div
            role="menuitem"
            aria-current="true"
            className="flex items-center justify-between gap-3 rounded-md bg-surface-card px-3 py-2.5 text-sm font-medium text-ink"
          >
            <span className="truncate">{activeTool}</span>
            <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          </div>
          <div className="my-2 h-px bg-hairline" aria-hidden="true" />
          <div className="px-3 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            {comingSoon}
          </div>
          {planned.map((item) => (
            <div
              key={item.name}
              role="menuitem"
              aria-disabled="true"
              className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground"
            >
              <span className="truncate">{item.name}</span>
              <span className="shrink-0 rounded-full bg-surface-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {comingSoon}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
