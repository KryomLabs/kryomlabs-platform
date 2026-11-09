import { Badge, Card } from '@kryomlabs/ui';
import type { BadgeVariant } from '@kryomlabs/ui';

interface StatusGroup {
  status: string;
  variant: BadgeVariant;
  areas: string[];
}

const groups: StatusGroup[] = [
  {
    status: 'Implemented',
    variant: 'success',
    areas: [
      'Command Center shell and navigation',
      'Design system and theming',
      'Module routing and placeholders',
    ],
  },
  {
    status: 'In development',
    variant: 'warning',
    areas: [
      'Research Workspace',
      'Research Programs',
      'Knowledge & Evidence',
      'Computational Lab',
    ],
  },
  {
    status: 'Planned',
    variant: 'neutral',
    areas: [
      'Scientific Divisions',
      'Research Briefs',
      'Publications & IP',
      'Experiments',
      'USIS engines',
      'Engineering Workspace',
      'Governance & Security',
      'Administration',
      'Backend services and authentication',
    ],
  },
];

export function DevStatusSection() {
  return (
    <section aria-labelledby="status-heading">
      <h2 id="status-heading" className="text-lg font-semibold text-primary">
        Platform development status
      </h2>
      <Card className="mt-3 flex flex-col gap-5">
        {groups.map((group) => (
          <div key={group.status}>
            <Badge variant={group.variant}>{group.status}</Badge>
            <ul className="mt-2 flex flex-col gap-1">
              {group.areas.map((area) => (
                <li key={area} className="text-sm text-secondary">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Card>
    </section>
  );
}
