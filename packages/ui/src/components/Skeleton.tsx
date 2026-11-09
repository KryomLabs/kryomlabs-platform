import type { HTMLAttributes } from 'react';
import { cx } from '../cx.ts';

export type SkeletonVariant = 'text' | 'circular' | 'rect';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
}

const variants: Record<SkeletonVariant, string> = {
  text: 'h-4 rounded',
  circular: 'rounded-full',
  rect: 'rounded-md',
};

export function Skeleton({
  variant = 'rect',
  className,
  ...rest
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'bg-raised motion-safe:animate-pulse',
        variants[variant],
        className,
      )}
      {...rest}
    />
  );
}
