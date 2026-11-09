import type { HTMLAttributes, ReactNode } from 'react';
import { Inbox } from 'lucide-react';
import { cx } from '../cx.ts';

export interface EmptyStateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div className={cx('px-6 py-12 text-center', className)} {...rest}>
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-raised text-muted [&_svg]:h-6 [&_svg]:w-6">
        {icon ?? <Inbox aria-hidden="true" />}
      </div>
      <p className="mt-4 text-base font-medium text-primary">{title}</p>
      {description ? (
        <p className="mx-auto mt-1 max-w-sm text-sm text-secondary">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
