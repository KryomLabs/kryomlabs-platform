import { useState } from 'react';
import { Link } from 'react-router';
import { FileText } from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  PageHeader,
  Textarea,
} from '@kryomlabs/ui';
import { cx } from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import { BRIEF_SECTIONS } from '../../app/research.ts';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

export function ResearchBriefsPage() {
  const [activeId, setActiveId] = useState(BRIEF_SECTIONS[0]?.id ?? '');
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const active =
    BRIEF_SECTIONS.find((section) => section.id === activeId) ??
    BRIEF_SECTIONS[0];
  if (!active) {
    return null;
  }
  const activeDraft = drafts[active.id] ?? '';

  function clearActiveDraft() {
    setDrafts((current) => {
      const next = { ...current };
      delete next[active.id];
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Research Briefs"
        description="Structured research brief viewer and editor. This workspace ships a template only: no brief content, findings, or references exist."
        actions={<Badge variant="accent">Sample template</Badge>}
      >
        <Breadcrumbs items={breadcrumbsFor('/research/briefs')} />
      </PageHeader>

      <ResearchNotice
        variant="sample"
        title="Sample template, no research content"
      >
        <p>
          Section headings and guidance below are illustrative. Researcher
          drafts entered here stay in local component state, and AI-generated
          brief content is not available in this milestone.
        </p>
      </ResearchNotice>

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Brief sections">
          <ol className="flex gap-1 overflow-x-auto border-b border-line pb-2 lg:flex-col lg:overflow-visible lg:border-b-0 lg:pb-0">
            {BRIEF_SECTIONS.map((section, index) => {
              const selected = section.id === active.id;
              const hasDraft = (drafts[section.id] ?? '').trim() !== '';
              return (
                <li key={section.id} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => setActiveId(section.id)}
                    aria-current={selected ? 'true' : undefined}
                    className={cx(
                      'flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm motion-safe:transition-colors',
                      selected
                        ? 'bg-raised font-medium text-primary'
                        : 'text-secondary hover:bg-raised hover:text-primary',
                    )}
                  >
                    <span className="font-mono text-xs text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 whitespace-nowrap lg:whitespace-normal">
                      {section.title}
                    </span>
                    {hasDraft ? (
                      <span
                        aria-label="Has local draft"
                        title="Has local draft"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <article aria-labelledby="brief-section-heading">
          <Card className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <FileText
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-teal-text"
                />
                <div>
                  <h2
                    id="brief-section-heading"
                    className="text-base font-semibold text-primary"
                  >
                    {active.title}
                  </h2>
                  <p className="mt-1 text-sm text-secondary">
                    {active.guidance}
                  </p>
                </div>
              </div>
              <Badge variant="neutral">Template</Badge>
            </div>

            <Textarea
              label={`Local draft for ${active.title}`}
              rows={6}
              value={activeDraft}
              hint="Researcher-written draft only. Not saved, not synchronized, never presented as a finding."
              onChange={(event) =>
                setDrafts((current) => ({
                  ...current,
                  [active.id]: event.target.value,
                }))
              }
              placeholder={`Draft the ${active.title.toLowerCase()} section…`}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted">
                {activeDraft.trim() === ''
                  ? 'No local draft for this section'
                  : 'Local draft, not saved'}
              </p>
              {activeDraft !== '' ? (
                <Button variant="ghost" size="sm" onClick={clearActiveDraft}>
                  Clear section draft
                </Button>
              ) : null}
            </div>
          </Card>
        </article>
      </div>

      <p className="text-sm text-secondary">
        Looking for published briefs? The global{' '}
        <Link to="/briefs" className="underline hover:text-primary">
          Research Briefs library
        </Link>{' '}
        remains a separate planned module.
      </p>
    </div>
  );
}
