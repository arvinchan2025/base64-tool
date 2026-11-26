import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../../lib/utils';

/**
 * ui/Button.tsx — DESIGN.md 按钮。
 * - default：珊瑚主按钮（hover/active 加深至 primary-active）。
 * - secondary / outline：奶油底 + hairline 边（两者等价，保留 outline 兼容旧调用）。
 * - ghost：透明底，仅文字。
 * - secondaryDark / ghostDark：深色产品面板内的按钮（保持深底浅字）。
 * - cream：珊瑚色块上的奶油反色按钮。
 * - tab / tabActive：分类切换（category-tab / category-tab-active）。
 * - 8px 圆角、40px 高、14px/500；焦点为 3px 珊瑚低透明外环。
 */
export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'secondaryDark'
  | 'ghostDark'
  | 'cream'
  | 'tab'
  | 'tabActive';
export type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

const baseCls =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ' +
  'text-sm font-medium leading-none transition-colors duration-150 ' +
  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25 ' +
  'disabled:pointer-events-none disabled:opacity-45';

const variantCls: Record<ButtonVariant, string> = {
  default:
    'bg-primary text-primary-foreground hover:bg-primary-active active:bg-primary-active',
  secondary:
    'border border-hairline bg-canvas text-ink hover:bg-surface-soft active:bg-surface-card',
  outline:
    'border border-hairline bg-canvas text-ink hover:bg-surface-soft active:bg-surface-card',
  ghost:
    'text-ink hover:bg-surface-card hover:text-ink active:bg-surface-strong',
  secondaryDark:
    'border border-on-dark/10 bg-panel-elevated text-on-dark hover:bg-on-dark/10 active:bg-on-dark/15',
  ghostDark:
    'text-on-dark-soft hover:bg-on-dark/10 hover:text-on-dark active:bg-on-dark/15',
  cream:
    'bg-cream text-cream-ink hover:bg-cream/90 active:bg-cream/80',
  tab: 'text-muted-foreground hover:text-ink',
  tabActive: 'bg-surface-card text-ink',
};

const sizeCls: Record<ButtonSize, string> = {
  default: 'h-10 px-5 py-2',
  sm: 'h-9 px-3.5',
  lg: 'h-12 px-7 text-base',
  /* 36px，对应 DESIGN.md 的 button-icon-circular。 */
  icon: 'h-9 w-9 rounded-full p-0',
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'default', size = 'default', asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(baseCls, variantCls[variant], sizeCls[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
