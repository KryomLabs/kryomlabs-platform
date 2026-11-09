import type { HTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cx } from '../cx.ts';

export interface LoadingStateProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
}

export function LoadingState({
  label = 'Loading…',
  className,
  ...rest
}: LoadingStateProps) {
  return (
    <div
      role="status"
      className={cx('flex flex-col items-center gap-3 px-6 py-12', className)}
      {...rest}
    >
      <LoaderCircle
        aria-hidden="true"
        className="h-6 w-6 text-accent-text motion-safe:animate-spin"
      />
      <p className="text-sm text-secondary">{label}</p>
    </div>
  );
}
