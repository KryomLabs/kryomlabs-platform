import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export interface TopHeaderProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function TopHeader({ className, children, ...rest }: TopHeaderProps) {
  return (
    <header
      className={cx(
        'sticky top-0 z-30 border-b border-line bg-surface',
        className,
      )}
      {...rest}
    >
      <div className="flex h-14 items-center gap-4 px-4 md:px-6">
        {children}
      </div>
    </header>
  );
}
