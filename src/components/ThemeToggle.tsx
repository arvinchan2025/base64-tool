'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Monitor } from 'lucide-react';
import type { Dict } from '../i18n/dictionaries/en';

/**
 * ThemeToggle.tsx — 明/暗切换（DESIGN.md button-icon-circular）。
 * 36px 圆形按钮：画布底 + hairline 边 + ink 图标。
 * 用 next-themes 的 setTheme；文案取字典（由 Server 侧下发）。
 */
export function ThemeToggle({ dict }: { dict: Dict }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setReady(true);
  }, []);

  const next = (() => {
    if (!ready) return 'system';
    return resolvedTheme === 'dark' ? 'light' : 'dark';
  })();

  function cycle() {
    if (!ready) return;
    setTheme(next);
  }

  const Icon = !ready ? Monitor : resolvedTheme === 'dark' ? Moon : Sun;
  const label = !ready
    ? dict.theme.auto
    : resolvedTheme === 'dark'
      ? dict.theme.switchLight
      : dict.theme.switchDark;

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-surface-soft focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
