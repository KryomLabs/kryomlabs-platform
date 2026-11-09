import { History } from 'lucide-react';
import { Card, EmptyState } from '@kryomlabs/ui';

export function RecentActivity() {
  return (
    <section aria-labelledby="activity-heading">
      <h2 id="activity-heading" className="text-lg font-semibold text-primary">
        Recent activity
      </h2>
      <Card className="mt-3 p-0">
        <EmptyState
          icon={<History aria-hidden="true" />}
          title="No recent activity"
          description="Activity will appear here once research modules are operational."
        />
      </Card>
    </section>
  );
}
