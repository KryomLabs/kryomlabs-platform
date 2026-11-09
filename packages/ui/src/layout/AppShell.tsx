import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function AppShell({ className, children, ...rest }: AppShellProps) {
  return (
    <div
      className={cx(
        'flex min-h-screen bg-app font-sans text-primary antialiased',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
