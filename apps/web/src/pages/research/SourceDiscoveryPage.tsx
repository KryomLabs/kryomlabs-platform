import { useMemo, useState } from 'react';
import { BookOpen, SearchX } from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
  Select,
} from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import {
  RESEARCH_DOMAINS,
  SAMPLE_SOURCES,
  SOURCE_TYPES,
} from '../../app/research.ts';
import { SampleBadge } from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

const ALL = 'all';

export function SourceDiscoveryPage() {
  const [query, setQuery] = useState('');
  const [sourceType, setSourceType] = useState<string>(ALL);
  const [domain, setDomain] = useState<string>(ALL);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return SAMPLE_SOURCES.filter((record) => {
      if (sourceType !== ALL && record.sourceType !== sourceType) {
        return false;
      }
      if (domain !== ALL && record.domain !== domain) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [record.title, record.authors, record.venue, record.year]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [query, sourceType, domain]);

  const filtersActive =
    query.trim() !== '' || sourceType !== ALL || domain !== ALL;

  function clearFilters() {
    setQuery('');
    setSourceType(ALL);
    setDomain(ALL);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Source Discovery"
        description="Search interface for future scientific literature retrieval. External providers are not connected."
        actions={<Badge variant="neutral">Not connected</Badge>}
      >
        <Breadcrumbs items={breadcrumbsFor('/research/sources')} />
      </PageHeader>

      <ResearchNotice
        variant="disconnected"
        title="External source discovery is not connected yet"
      >
        <p>
          No search on this page has queried arXiv, OpenAlex, or any external
          provider. The records below are illustrative demo entries that show
          the publication metadata layout only.
        </p>
      </ResearchNotice>

      <Card className="flex flex-col gap-4">
        <div className="grid gap-4 lg:grid-cols-[1fr_200px_200px]">
          <Input
            label="Search sources"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the illustrative sample records…"
            hint="Filters the sample records below. It queries no external provider."
          />
          <Select
            label="Source type"
            value={sourceType}
            onChange={(event) => setSourceType(event.target.value)}
          >
            <option value={ALL}>All source types</option>
            {SOURCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          <Select
            label="Scientific domain"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
          >
            <option value={ALL}>All domains</option>
            {RESEARCH_DOMAINS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
        {filtersActive ? (
          <div>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear search and filters
            </Button>
          </div>
        ) : null}
      </Card>

      <section aria-labelledby="source-results-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="source-results-heading"
            className="text-lg font-semibold text-primary"
          >
            Results
          </h2>
          <p aria-live="polite" className="text-sm text-muted">
            {results.length === 1
              ? '1 sample record'
              : `${results.length} sample records`}
          </p>
        </div>

        {results.length === 0 ? (
          <Card className="mt-3 p-0">
            <EmptyState
              icon={<SearchX aria-hidden="true" />}
              title="No sample records match"
              description="No illustrative demo records match this search. External literature search is not available yet."
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear search and filters
                </Button>
              }
            />
          </Card>
        ) : (
          <ul
            aria-label="Sample source records"
            className="mt-3 flex flex-col gap-4"
          >
            {results.map((record) => (
              <li key={record.id}>
                <Card className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <BookOpen
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 shrink-0 text-teal-text"
                      />
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-primary">
                          {record.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-secondary">
                          {record.authors} · {record.year}
                        </p>
                        <p className="text-sm text-muted">{record.venue}</p>
                      </div>
                    </div>
                    <SampleBadge />
                  </div>
                  <dl className="grid gap-2 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-muted">Source type</dt>
                      <dd className="text-secondary">{record.sourceType}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Scientific domain</dt>
                      <dd className="text-secondary">{record.domain}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Source status</dt>
                      <dd className="text-secondary">
                        Illustrative demo record
                      </dd>
                    </div>
                  </dl>
                  <p className="text-xs text-muted">
                    Not a real publication. Titles, authors, and venues are
                    placeholders for layout purposes only.
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
