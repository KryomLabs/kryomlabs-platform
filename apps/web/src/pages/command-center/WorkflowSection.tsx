import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';

const stages = [
  'Research',
  'Understand',
  'Hypothesize',
  'Plan',
  'Investigate',
  'Validate',
  'Discover',
  'Engineer',
];

export function WorkflowSection() {
  return (
    <section aria-labelledby="workflow-heading">
      <h2 id="workflow-heading" className="text-lg font-semibold text-primary">
        Research workflow
      </h2>
      <ol className="mt-3 flex flex-wrap items-center gap-2">
        {stages.map((stage, index) => (
          <Fragment key={stage}>
            {index > 0 ? (
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4 text-muted" />
              </li>
            ) : null}
            <li className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2">
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium text-primary">{stage}</span>
            </li>
          </Fragment>
        ))}
      </ol>
      <p className="mt-2 text-sm text-secondary">
        Reference workflow. Stages are not yet automated.
      </p>
    </section>
  );
}
