import { useNavigate } from 'react-router';
import { SearchX } from 'lucide-react';
import { Button, EmptyState } from '@kryomlabs/ui';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto w-full max-w-xl">
      <EmptyState
        icon={<SearchX aria-hidden="true" />}
        title="Page not found"
        description="The page you requested does not exist."
        action={
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to Command Center
          </Button>
        }
      />
    </div>
  );
}
