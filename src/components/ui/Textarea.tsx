import * as React from 'react';
import { cn } from '../../../lib/utils';

/**
 * ui/Textarea.tsx — DESIGN.md 文本区。
 * - 默认：奶油画布底 + hairline 边 + 8px 圆角。
 * - 深色产品面板内的输出区由调用方覆盖为 bg-panel-soft / text-on-dark。
 * - 焦点：珊瑚边框 + 3px 低透明珊瑚外环。
 * - Base64 内容区由调用方叠加 font-mono。
 */
export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'flex w-full resize-y rounded-md border border-hairline bg-canvas ' +
            'px-4 py-3 text-sm leading-relaxed text-ink ' +
            'placeholder:text-muted-foreground/80 ' +
            'transition-colors duration-150 ' +
            'focus-visible:border-primary focus-visible:outline-none ' +
            'focus-visible:ring-[3px] focus-visible:ring-primary/25 ' +
            'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
