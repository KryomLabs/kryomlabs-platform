import { useNavigate } from 'react-router';
import type { LucideIcon } from 'lucide-react';
import { BookOpen, Cpu, FlaskConical, Layers } from 'lucide-react';
import { Button } from '@kryomlabs/ui';

interface QuickAction {
  label: string;
  detail: string;
  path: string;
  icon: LucideIcon;
}

const actions: QuickAction[] = [
  {
    label: 'Open Research Workspace',
    detail: 'Continue investigations',
    path: '/research',
    icon: FlaskConical,
  },
  {
    label: 'Explore Research Programs',
    detail: 'Browse the portfolio',
    path: '/programs',
    icon: Layers,
  },
  {
    label: 'Browse Knowledge & Evidence',
    detail: 'Search the evidence base',
    path: '/knowledge',
    icon: BookOpen,
  },
  {
    label: 'View Computational Lab',
    detail: 'Inspect compute setup',
    path: '/computational-lab',
    icon: Cpu,
  },
];

export function QuickActions() {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="actions-heading">
      <h2 id="actions-heading" className="text-lg font-semibold text-primary">
        Quick actions
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.path}
              variant="secondary"
              onClick={() => navigate(action.path)}
              className="h-auto justify-start p-4"
            >
              <Icon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-teal-text"
              />
              <span className="text-left">
                <span className="block text-sm font-medium">
                  {action.label}
                </span>
                <span className="block text-xs font-normal text-secondary">
                  {action.detail}
                </span>
              </span>
            </Button>
          );
        })}
      </div>
    </section>
  );
}
