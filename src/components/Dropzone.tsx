'use client';

import * as React from 'react';
import { CloudUpload, FileUp } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Dropzone.tsx — 文件拖拽/点击上传区。
 * - 原生 <input type=file> 用 sr-only 隐藏，点击整块触发 input.click()；
 *   支持拖拽，拖拽态以珊瑚描边高亮。
 * - 视觉：奶油底 + 虚线 hairline + 12px 圆角；圆形图标座沿用图标按钮语汇。
 * - 文案由父组件经 props 传入，避免整本字典进入客户端 bundle。
 */
interface DropzoneProps {
  title: string;
  hint: string;
  /** 当前选中文件名（无则展示引导态）。 */
  fileName: string | null;
  disabled?: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
  onFile: (file: File) => void;
}

export function Dropzone({
  title,
  hint,
  fileName,
  disabled = false,
  inputRef,
  onFile,
}: DropzoneProps) {
  const [dragging, setDragging] = React.useState(false);

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        disabled={disabled}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) onFile(file);
        }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => {
          if (disabled) return;
          inputRef.current?.click();
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (disabled) return;
          const file = e.dataTransfer.files?.[0];
          if (file) onFile(file);
        }}
        data-dragging={dragging || undefined}
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center gap-2 ' +
            'rounded-lg border border-dashed border-hairline bg-surface-soft px-6 py-10 text-center ' +
            'transition-colors duration-150 hover:border-primary/50 hover:bg-surface-card ' +
            'data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/5 ' +
            'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25',
          disabled && 'cursor-not-allowed opacity-50'
        )}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas text-primary">
          {fileName ? (
            <FileUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <CloudUpload className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        {fileName ? (
          <span className="max-w-full truncate text-sm font-medium text-ink">
            {fileName}
          </span>
        ) : (
          <>
            <span className="text-sm font-medium text-ink">{title}</span>
            <span className="text-[13px] text-muted-foreground">{hint}</span>
          </>
        )}
      </div>
    </div>
  );
}
