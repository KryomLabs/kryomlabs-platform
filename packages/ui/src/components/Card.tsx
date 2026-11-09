import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className, children, ...rest }: CardProps) {
  return (
    <div
      className={cx('rounded-lg border border-line bg-surface p-6', className)}
      {...rest}
    >
      {children}
    </div>
  );
}
