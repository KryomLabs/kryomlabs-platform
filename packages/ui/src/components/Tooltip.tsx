import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  side?: TooltipSide;
  children: ReactNode;
}

const positions: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'top-1/2 right-full mr-2 -translate-y-1/2',
  right: 'top-1/2 left-full ml-2 -translate-y-1/2',
};

export function Tooltip({
  label,
  side = 'top',
  className,
  children,
  ...rest
}: TooltipProps) {
  return (
    <div className={cx('group relative inline-flex', className)} {...rest}>
      {children}
      <span
        role="tooltip"
        className={cx(
          'pointer-events-none absolute z-50 rounded-md border border-line bg-raised px-2 py-1 text-xs whitespace-nowrap text-primary opacity-0 motion-safe:transition-opacity group-hover:opacity-100 group-focus-within:opacity-100',
          positions[side],
        )}
      >
        {label}
      </span>
    </div>
  );
}
