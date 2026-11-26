import * as React from 'react';
import { cn } from '../../../lib/utils';

/**
 * ui/Card.tsx — DESIGN.md 卡片。
 * - surface（默认）：奶油卡片面（surface-card），无阴影、无边框；层级靠色块。
 * - outline：画布底 + 1px hairline，用于文件区 / 连接器式内容。
 * - dark：深色产品面（panel + on-dark），用于代码窗口类内容。
 * - 12px 圆角，桌面内边距 32px（p-6 → md:p-8）。
 * - CardTitle 使用衬线展示体（display-sm 阶梯），保持编辑式语气。
 */
export type CardVariant = 'surface' | 'outline' | 'dark';

const variantCls: Record<CardVariant, string> = {
  surface: 'bg-surface-card text-ink',
  outline: 'border border-hairline bg-canvas text-ink',
  dark: 'border border-on-dark/10 bg-panel text-on-dark',
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'surface', ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-lg', variantCls[variant], className)}
      {...props}
    />
  )
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-2 p-6 pb-0 md:p-8 md:pb-0', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn(
      'font-display text-[24px] font-normal leading-tight tracking-[-0.015em] text-ink md:text-[28px]',
      className
    )}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm leading-relaxed text-muted-foreground', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-4 md:p-8 md:pt-5', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0 md:p-8 md:pt-0', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
