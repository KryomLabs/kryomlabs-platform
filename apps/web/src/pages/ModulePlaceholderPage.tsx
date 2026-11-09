import { useNavigate } from 'react-router';
import { Badge, Breadcrumbs, Button, Card, PageHeader } from '@kryomlabs/ui';
import type { NavItem } from '../app/navigation.ts';
import {
  STATUS_BADGE,
  STATUS_LABEL,
  breadcrumbsFor,
} from '../app/navigation.ts';

export function ModulePlaceholderPage({ item }: { item: NavItem }) {
  const navigate = useNavigate();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PageHeader
        title={item.label}
        description={item.tagline}
        actions={
          <Badge variant={STATUS_BADGE[item.status]}>
            {STATUS_LABEL[item.status]}
          </Badge>
        }
      >
        <Breadcrumbs items={breadcrumbsFor(item.path)} />
      </PageHeader>
      <Card className="flex flex-col gap-4">
        <p className="text-sm text-secondary">{item.description}</p>
        <div>
          <h2 className="text-sm font-semibold text-primary">
            Planned capabilities
          </h2>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
            {item.capabilities.map((capability) => (
              <li key={capability} className="text-sm text-secondary">
                {capability}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-muted">
          {item.status === 'in-development'
            ? 'Implementation is underway. Nothing here is operational yet.'
            : 'This module is planned and not yet implemented.'}
        </p>
        <div>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to Command Center
          </Button>
        </div>
      </Card>
    </div>
  );
}
