import { Badge, Breadcrumbs, PageHeader } from '@kryomlabs/ui';
import { DevStatusSection } from './command-center/DevStatusSection.tsx';
import { OverviewCards } from './command-center/OverviewCards.tsx';
import { QuickActions } from './command-center/QuickActions.tsx';
import { RecentActivity } from './command-center/RecentActivity.tsx';
import { WorkflowSection } from './command-center/WorkflowSection.tsx';

export function CommandCenterPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <PageHeader
        title="Command Center"
        description="KryomLabs Universal Scientific Intelligence Platform at its initial development stage. Core infrastructure is being established; most modules are placeholders."
        actions={<Badge variant="teal">v0.1.0</Badge>}
      >
        <Breadcrumbs items={[{ label: 'Command Center' }]} />
      </PageHeader>
      <OverviewCards />
      <WorkflowSection />
      <QuickActions />
      <RecentActivity />
      <DevStatusSection />
    </div>
  );
}
