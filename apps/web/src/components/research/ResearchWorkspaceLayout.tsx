import { NavLink, Outlet } from 'react-router';
import { cx } from '@kryomlabs/ui';
import { researchSections } from '../../app/research.ts';

/**
 * Shared shell for all `/research/*` routes: section navigation plus the
 * active section page. The global application shell stays untouched.
 */
export function ResearchWorkspaceLayout() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <nav aria-label="Research sections">
        <ul className="flex gap-1 overflow-x-auto border-b border-line">
          {researchSections.map((section) => {
            const Icon = section.icon;
            return (
              <li key={section.path} className="shrink-0">
                <NavLink
                  to={section.path}
                  end={section.path === '/research'}
                  className={({ isActive }) =>
                    cx(
                      '-mb-px flex items-center gap-2 border-b-2 px-3 py-2 text-sm font-medium whitespace-nowrap motion-safe:transition-colors',
                      isActive
                        ? 'border-accent text-primary'
                        : 'border-transparent text-muted hover:text-secondary',
                    )
                  }
                >
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {section.shortLabel}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
