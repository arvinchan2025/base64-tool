'use client';

import * as React from 'react';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import { cn } from '../../../lib/utils';

/**
 * ui/Switch.tsx — Radix Switch 封装（URL-safe / Base64URL）。
 * 36px 轨道（h-6 w-11）、奶油色拇指；开启态为珊瑚主色。
 * 深色产品面板内可覆盖未开启轨道色：data-[state=unchecked]:bg-on-dark/20。
 */
const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    ref={ref}
    className={cn(
      'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full ' +
        'border-2 border-transparent transition-colors duration-150 ' +
        'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25 ' +
        'disabled:cursor-not-allowed disabled:opacity-50 ' +
        'data-[state=checked]:bg-primary data-[state=unchecked]:bg-surface-strong',
      className
    )}
    {...props}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'pointer-events-none block h-5 w-5 rounded-full bg-cream shadow-soft ' +
          'ring-0 transition-transform duration-150 ' +
          'data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0'
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
