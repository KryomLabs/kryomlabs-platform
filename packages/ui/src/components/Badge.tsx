import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export type BadgeVariant =
  'neutral' | 'accent' | 'teal' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variants: Record<BadgeVariant, string> = {
  neutral: 'border-line bg-raised text-secondary',
  accent: 'border-accent/30 bg-accent-subtle text-accent-text',
  teal: 'border-teal/30 bg-teal-subtle text-teal-text',
  success: 'border-success/30 bg-success-subtle text-success-text',
  warning: 'border-warning/30 bg-warning-subtle text-warning-text',
  danger: 'border-danger/30 bg-danger-subtle text-danger-text',
};

export function Badge({
  variant = 'neutral',
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
