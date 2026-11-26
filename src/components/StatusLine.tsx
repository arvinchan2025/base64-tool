'use client';

import * as React from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * StatusLine.tsx — 统一状态行。
 * - ''：中性提示（奶油面上 muted，深色面板上 on-dark-soft）。
 * - success / danger：语义状态色；onDark 时使用深色面板上的高亮变体。
 * - aria-live：普通状态 polite，错误 assertive + role="alert"。
 * - 无消息时保留最小高度，避免布局跳动。
 */
export type StatusType = '' | 'success' | 'danger';

export interface StatusLineProps {
  type?: StatusType;
  message?: string;
  className?: string;
  /** 放置在深色产品面板（panel）内时启用。 */
  onDark?: boolean;
}

const lightConfig = {
  '': { cls: 'text-muted-foreground', Icon: Info },
  success: { cls: 'text-success', Icon: CheckCircle2 },
  danger: { cls: 'text-danger', Icon: XCircle },
} as const;

const darkConfig = {
  '': { cls: 'text-on-dark-soft', Icon: Info },
  success: { cls: 'text-success-on-dark', Icon: CheckCircle2 },
  danger: { cls: 'text-danger-on-dark', Icon: XCircle },
} as const;

export function StatusLine({
  type = '',
  message,
  className,
  onDark = false,
}: StatusLineProps) {
  if (!message) {
    return (
      <div className={cn('mt-3 min-h-[20px]', className)} aria-hidden="true" />
    );
  }
  const { cls, Icon } = (onDark ? darkConfig : lightConfig)[type];
  const isDanger = type === 'danger';
  return (
    <div
      className={cn(
        'mt-3 flex min-h-[20px] items-start gap-1.5 text-[13px] leading-relaxed',
        cls,
        className
      )}
      role={isDanger ? 'alert' : 'status'}
      aria-live={isDanger ? 'assertive' : 'polite'}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0">{message}</span>
    </div>
  );
}
