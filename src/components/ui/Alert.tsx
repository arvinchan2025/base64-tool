import * as React from 'react';
import { cn } from '../../../lib/utils';

/**
 * ui/Alert.tsx — 提示块（当前页面未使用，保留给后续说明类内容）。
 * danger / success 走语义状态色 + 低饱和底；info 走奶油面 + hairline。
 */
type AlertVariant = 'danger' | 'success' | 'info';

const variantCls: Record<AlertVariant, string> = {
  danger: 'border-danger/25 bg-danger-bg text-danger',
  success: 'border-success/25 bg-success-bg text-success',
  info: 'border-hairline bg-surface-soft text-body',
};

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export function Alert({ className, variant = 'info', ...props }: AlertProps) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-md border px-4 py-3 text-sm',
        variantCls[variant],
        className
      )}
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mb-1 font-medium leading-none tracking-tight', className)}
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('text-sm leading-relaxed', className)} {...props} />
  );
}
