import { Link, NavLink } from 'react-router';
import { cx } from '@kryomlabs/ui';
import type { ModuleStatus } from '../app/navigation.ts';
import { STATUS_LABEL, navigation } from '../app/navigation.ts';

const dot: Record<ModuleStatus, string> = {
  available: 'bg-success',
  'in-development': 'bg-warning',
  planned: 'bg-muted',
};

const legend: ModuleStatus[] = ['available', 'in-development', 'planned'];

export function SidebarNavigation({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="flex h-full flex-col gap-6">
      <Link
        to="/"
        onClick={onNavigate}
        className="flex items-center gap-3 rounded-md px-2 py-1"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-graphite">
          <img
            src="/brand/kryomlabs-mark.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 object-contain"
          />
        </span>
        <span>
          <span className="block text-sm font-semibold text-primary">
            KryomLabs
          </span>
          <span className="block text-xs text-muted">Command Center</span>
        </span>
      </Link>
      <nav
        aria-label="Primary"
        className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto"
      >
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="px-3 text-xs font-semibold tracking-wide text-muted uppercase">
              {section.title}
            </p>
            <ul className="mt-1 flex flex-col gap-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cx(
                          'flex items-center gap-3 rounded-md px-3 py-2 text-sm motion-safe:transition-colors',
                          isActive
                            ? 'bg-raised font-medium text-primary'
                            : 'text-secondary hover:bg-raised hover:text-primary',
                        )
                      }
                    >
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      <span
                        aria-hidden="true"
                        title={STATUS_LABEL[item.status]}
                        className={cx(
                          'h-1.5 w-1.5 shrink-0 rounded-full',
                          dot[item.status],
                        )}
                      />
                      <span className="sr-only">
                        {STATUS_LABEL[item.status]}
                      </span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-1 border-t border-line pt-3">
        {legend.map((status) => (
          <p
            key={status}
            className="flex items-center gap-2 px-3 text-xs text-muted"
          >
            <span
              aria-hidden="true"
              className={cx('h-1.5 w-1.5 rounded-full', dot[status])}
            />
            {STATUS_LABEL[status]}
          </p>
        ))}
      </div>
    </div>
  );
}
