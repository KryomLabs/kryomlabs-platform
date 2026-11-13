import type { ReactNode } from 'react';
import { Info, PencilLine, TriangleAlert, Unplug } from 'lucide-react';
import { cx } from '@kryomlabs/ui';

export type ResearchNoticeVariant =
  'sample' | 'local' | 'disconnected' | 'caution';

const icons = {
  sample: Info,
  local: PencilLine,
  disconnected: Unplug,
  caution: TriangleAlert,
} as const;

/**
 * Consistent honesty banner for the Research Workspace. Every variant states
 * a data limitation; content below it must never contradict the banner.
 */
export function ResearchNotice({
  variant,
  title,
  children,
}: {
  variant: ResearchNoticeVariant;
  title: string;
  children: ReactNode;
}) {
  const Icon = icons[variant];
  return (
    <div
      className={cx(
        'flex items-start gap-3 rounded-md border px-4 py-3',
        variant === 'disconnected' || variant === 'caution'
          ? 'border-warning/30 bg-warning-subtle'
          : 'border-line bg-raised',
      )}
    >
      <Icon
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
      />
      <div>
        <p className="text-sm font-medium text-primary">{title}</p>
        <div className="mt-0.5 text-sm text-secondary">{children}</div>
      </div>
    </div>
  );
}
