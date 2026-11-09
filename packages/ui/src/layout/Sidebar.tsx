import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Sidebar({
  open,
  onClose,
  className,
  children,
  ...rest
}: SidebarProps) {
  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      ) : null}
      <aside
        className={cx(
          'fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-line bg-surface motion-safe:transition-transform md:static md:z-auto md:translate-x-0 md:visible',
          open ? 'visible translate-x-0' : 'invisible -translate-x-full',
          className,
        )}
        {...rest}
      >
        <div className="h-full overflow-y-auto p-4">{children}</div>
      </aside>
    </>
  );
}
