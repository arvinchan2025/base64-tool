import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn — 合并类名工具（shadcn 惯例）。需依赖 clsx + tailwind-merge。
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
