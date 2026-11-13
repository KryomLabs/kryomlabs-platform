import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronRight, FolderOpen, History } from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  EmptyState,
  PageHeader,
} from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import { researchSections } from '../../app/research.ts';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

const STATUS_ROWS: Array<{ label: string; value: string }> = [
  { label: 'Open research questions', value: '0' },
  { label: 'Connected sources', value: '0' },
  { label: 'Evidence records', value: '0' },
  { label: 'Research notes', value: '0' },
  { label: 'Hypotheses', value: '0' },
  { label: 'Investigation plans', value: '0' },
  { label: 'Research briefs', value: '0' },
];

const QUICK_ACTIONS = [
  {
    label: 'New research question',
    detail: 'Draft a question locally',
    path: '/research/questions',
  },
  {
    label: 'Discover sources',
    detail: 'Browse the sample catalog',
    path: '/research/sources',
  },
  {
    label: 'Collect evidence',
    detail: 'Organize local evidence drafts',
    path: '/research/evidence',
  },
  {
    label: 'Write a research brief',
    detail: 'Work from the brief template',
    path: '/research/briefs',
  },
];

export function ResearchOverviewPage() {
  const navigate = useNavigate();
  const workflow = researchSections.filter(
    (section) => section.path !== '/research',
  );

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Research Workspace"
        description="Central environment for organizing research questions, sources, evidence, notes, hypotheses, plans, and briefs. This milestone ships the interface only: no research backend, retrieval, or AI reasoning is connected."
        actions={<Badge variant="warning">In development</Badge>}
      >
        <Breadcrumbs items={breadcrumbsFor('/research')} />
      </PageHeader>

      <ResearchNotice variant="local" title="Interface only, no stored records">
        <p>
          There are no real research projects or activity records yet. Drafts
          created on section pages stay in local component state and are never
          sent to a backend.
        </p>
      </ResearchNotice>

      <section aria-labelledby="research-status-heading">
        <h2
          id="research-status-heading"
          className="text-lg font-semibold text-primary"
        >
          Research status summary
        </h2>
        <Card className="mt-3 p-0">
          <dl className="divide-y divide-line">
            {STATUS_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 px-6 py-3"
              >
                <dt className="text-sm text-secondary">{row.label}</dt>
                <dd className="font-mono text-sm text-primary">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <p className="mt-2 text-sm text-secondary">
          Counts reflect connected records. Session-only drafts are not counted
          here.
        </p>
      </section>

      <section aria-labelledby="research-workflow-heading">
        <h2
          id="research-workflow-heading"
          className="text-lg font-semibold text-primary"
        >
          Research workflow
        </h2>
        <ol className="mt-3 flex flex-wrap items-center gap-2">
          {workflow.map((section, index) => (
            <Fragment key={section.path}>
              {index > 0 ? (
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-muted" />
                </li>
              ) : null}
              <li>
                <Link
                  to={section.path}
                  className="flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 hover:border-muted motion-safe:transition-colors"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-primary">
                    {section.shortLabel}
                  </span>
                </Link>
              </li>
            </Fragment>
          ))}
        </ol>
        <p className="mt-2 text-sm text-secondary">
          Reference workflow. Stages are navigation only and run no automation.
        </p>
      </section>

      <section aria-labelledby="research-projects-heading">
        <h2
          id="research-projects-heading"
          className="text-lg font-semibold text-primary"
        >
          Recent research projects
        </h2>
        <Card className="mt-3 p-0">
          <EmptyState
            icon={<FolderOpen aria-hidden="true" />}
            title="No research projects"
            description="Projects will appear here once research records exist. No demonstration projects are invented."
          />
        </Card>
      </section>

      <section aria-labelledby="research-actions-heading">
        <h2
          id="research-actions-heading"
          className="text-lg font-semibold text-primary"
        >
          Quick actions
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {QUICK_ACTIONS.map((action) => (
            <Button
              key={action.path + action.label}
              variant="secondary"
              onClick={() => navigate(action.path)}
              className="h-auto justify-start p-4"
            >
              <span className="text-left">
                <span className="block text-sm font-medium">
                  {action.label}
                </span>
                <span className="block text-xs font-normal text-secondary">
                  {action.detail}
                </span>
              </span>
            </Button>
          ))}
        </div>
      </section>

      <section aria-labelledby="research-activity-heading">
        <h2
          id="research-activity-heading"
          className="text-lg font-semibold text-primary"
        >
          Research activity
        </h2>
        <Card className="mt-3 p-0">
          <EmptyState
            icon={<History aria-hidden="true" />}
            title="No research activity"
            description="Activity will appear here once research modules are operational."
          />
        </Card>
      </section>
    </div>
  );
}
