import { useNavigate } from 'react-router';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Atom, BookOpen, Cpu, Layers } from 'lucide-react';
import { Badge, Button, Card } from '@kryomlabs/ui';
import type { BadgeVariant } from '@kryomlabs/ui';

interface OverviewItem {
  title: string;
  status: string;
  variant: BadgeVariant;
  note: string;
  path: string;
  icon: LucideIcon;
}

const items: OverviewItem[] = [
  {
    title: 'Research Programs',
    status: 'In development',
    variant: 'warning',
    note: 'Program records are not configured yet.',
    path: '/programs',
    icon: Layers,
  },
  {
    title: 'Scientific Divisions',
    status: 'Planned',
    variant: 'neutral',
    note: 'Division directory is planned.',
    path: '/divisions',
    icon: Atom,
  },
  {
    title: 'Knowledge & Evidence',
    status: 'In development',
    variant: 'warning',
    note: 'No findings curated yet.',
    path: '/knowledge',
    icon: BookOpen,
  },
  {
    title: 'Computational Infrastructure',
    status: 'Not configured',
    variant: 'neutral',
    note: 'No compute backends connected.',
    path: '/computational-lab',
    icon: Cpu,
  },
];

export function OverviewCards() {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="text-lg font-semibold text-primary">
        Platform overview
      </h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Icon aria-hidden="true" className="h-5 w-5 text-teal-text" />
                <Badge variant={item.variant}>{item.status}</Badge>
              </div>
              <p className="text-sm font-medium text-primary">{item.title}</p>
              <p className="flex-1 text-sm text-secondary">{item.note}</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(item.path)}
                className="self-start"
              >
                Open
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
