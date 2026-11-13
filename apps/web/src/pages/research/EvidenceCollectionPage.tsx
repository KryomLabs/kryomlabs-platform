import { useState } from 'react';
import { Database, Plus } from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  PageHeader,
  Select,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  Textarea,
} from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import type { EvidenceItem, EvidenceKind } from '../../app/research.ts';
import { EVIDENCE_TYPES, EVIDENCE_VERIFICATIONS } from '../../app/research.ts';
import {
  EvidenceKindBadge,
  LocalDraftBadge,
} from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

type EvidenceTab =
  | 'all'
  | 'verified-source'
  | 'researcher-observation'
  | 'ai-interpretation'
  | 'unverified-claim';

const TABS: Array<{ value: EvidenceTab; label: string }> = [
  { value: 'all', label: 'All evidence' },
  { value: 'verified-source', label: 'Verified source evidence' },
  { value: 'researcher-observation', label: 'Researcher observations' },
  { value: 'ai-interpretation', label: 'AI-generated interpretations' },
  { value: 'unverified-claim', label: 'Unverified claims' },
];

/** Drafts can only be entered as researcher content, never as verified. */
const DRAFT_KINDS: Array<{ value: EvidenceKind; label: string }> = [
  { value: 'researcher-observation', label: 'Researcher observation' },
  { value: 'unverified-claim', label: 'Unverified claim' },
];

const TAB_EMPTY: Record<EvidenceTab, { title: string; description: string }> = {
  all: {
    title: 'No evidence records',
    description:
      'No evidence drafts have been organized yet. Add one to start building the collection.',
  },
  'verified-source': {
    title: 'No verified source evidence',
    description:
      'Verification requires connected sources and review. Sample content is never labeled as verified.',
  },
  'researcher-observation': {
    title: 'No researcher observations',
    description:
      'Observations recorded by researchers will appear here. Nothing has been recorded yet.',
  },
  'ai-interpretation': {
    title: 'No AI-generated interpretations',
    description:
      'AI assistance is not available in this milestone, so no AI-generated interpretations exist.',
  },
  'unverified-claim': {
    title: 'No unverified claims',
    description:
      'Claims awaiting verification will appear here. Nothing has been recorded yet.',
  },
};

interface EvidenceDraft {
  title: string;
  sourceReference: string;
  evidenceType: string;
  question: string;
  kind: EvidenceKind;
  verification: string;
  notes: string;
  provenance: string;
}

const EMPTY_DRAFT: EvidenceDraft = {
  title: '',
  sourceReference: '',
  evidenceType: EVIDENCE_TYPES[0] ?? 'Other',
  question: '',
  kind: 'researcher-observation',
  verification: EVIDENCE_VERIFICATIONS[0] ?? 'Unreviewed',
  notes: '',
  provenance: '',
};

let draftCounter = 0;
function nextId() {
  draftCounter += 1;
  return `evidence-draft-${draftCounter}`;
}

export function EvidenceCollectionPage() {
  const [items, setItems] = useState<EvidenceItem[]>([]);
  const [tab, setTab] = useState<EvidenceTab>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<EvidenceDraft>(EMPTY_DRAFT);
  const [titleError, setTitleError] = useState<string | null>(null);

  const visible =
    tab === 'all' ? items : items.filter((item) => item.kind === tab);

  function openCreate() {
    setDraft(EMPTY_DRAFT);
    setTitleError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setTitleError(null);
  }

  function saveDraft() {
    if (draft.title.trim() === '') {
      setTitleError('Give the evidence a title.');
      return;
    }
    setItems((current) => [
      ...current,
      { id: nextId(), ...draft, title: draft.title.trim() },
    ]);
    closeModal();
  }

  function deleteItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Evidence Collection"
        description="Organize evidence with clear provenance and verification status. Drafts stay in this browser session."
        actions={
          <>
            <Badge variant="neutral">Local drafts only</Badge>
            <Button size="sm" onClick={openCreate}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              Add evidence draft
            </Button>
          </>
        }
      >
        <Breadcrumbs items={breadcrumbsFor('/research/evidence')} />
      </PageHeader>

      <ResearchNotice
        variant="caution"
        title="Evidence categories are kept strictly separate"
      >
        <p>
          Verified source evidence, researcher observations, AI-generated
          interpretations, and unverified claims are distinct categories. No
          sample content on this page is scientifically verified.
        </p>
      </ResearchNotice>

      <Tabs
        defaultValue="all"
        value={tab}
        onValueChange={(value) => setTab(value as EvidenceTab)}
      >
        <TabsList
          label="Filter evidence by category"
          className="overflow-x-auto"
        >
          {TABS.map((item) => (
            <Tab key={item.value} value={item.value}>
              {item.label}
            </Tab>
          ))}
        </TabsList>
        {TABS.map((item) => (
          <TabPanel key={item.value} value={item.value}>
            {item.value !== tab ? null : visible.length === 0 ? (
              <Card className="p-0">
                <EmptyState
                  icon={<Database aria-hidden="true" />}
                  title={TAB_EMPTY[item.value].title}
                  description={TAB_EMPTY[item.value].description}
                  action={
                    item.value === 'all' ? (
                      <Button variant="secondary" onClick={openCreate}>
                        <Plus aria-hidden="true" className="h-4 w-4" />
                        Add evidence draft
                      </Button>
                    ) : undefined
                  }
                />
              </Card>
            ) : (
              <ul aria-label="Evidence drafts" className="flex flex-col gap-4">
                {visible.map((entry) => (
                  <li key={entry.id}>
                    <Card className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="text-base font-semibold text-primary">
                          {entry.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2">
                          <LocalDraftBadge />
                          <EvidenceKindBadge kind={entry.kind} />
                        </div>
                      </div>
                      <dl className="grid gap-2 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-muted">
                            Source reference
                          </dt>
                          <dd className="text-secondary">
                            {entry.sourceReference || 'Not specified'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted">Evidence type</dt>
                          <dd className="text-secondary">
                            {entry.evidenceType}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted">
                            Research question
                          </dt>
                          <dd className="text-secondary">
                            {entry.question || 'Not linked'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted">
                            Verification status
                          </dt>
                          <dd className="text-secondary">
                            {entry.verification}
                          </dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-muted">Provenance</dt>
                          <dd className="text-secondary">
                            {entry.provenance || 'Not recorded'}
                          </dd>
                        </div>
                        {entry.notes ? (
                          <div className="sm:col-span-2">
                            <dt className="text-xs text-muted">
                              Evidence notes
                            </dt>
                            <dd className="text-secondary">{entry.notes}</dd>
                          </div>
                        ) : null}
                      </dl>
                      <div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteItem(entry.id)}
                        >
                          Discard
                        </Button>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>
        ))}
      </Tabs>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title="Add evidence draft"
        description="Draft only. Nothing is saved to a backend."
        size="lg"
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            saveDraft();
          }}
        >
          <Input
            label="Evidence title"
            value={draft.title}
            error={titleError ?? undefined}
            onChange={(event) => {
              setDraft({ ...draft, title: event.target.value });
              if (titleError) {
                setTitleError(null);
              }
            }}
            placeholder="What does this evidence record?"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Source reference"
              value={draft.sourceReference}
              hint="Internal reference only, not a verified citation."
              onChange={(event) =>
                setDraft({ ...draft, sourceReference: event.target.value })
              }
              placeholder="Internal identifier or working note…"
            />
            <Select
              label="Evidence type"
              value={draft.evidenceType}
              onChange={(event) =>
                setDraft({ ...draft, evidenceType: event.target.value })
              }
            >
              {EVIDENCE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>
          <Input
            label="Research question association"
            value={draft.question}
            onChange={(event) =>
              setDraft({ ...draft, question: event.target.value })
            }
            placeholder="Which question does this evidence relate to?"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Evidence category"
              value={draft.kind}
              hint="Verified status requires connected sources and review."
              onChange={(event) =>
                setDraft({ ...draft, kind: event.target.value as EvidenceKind })
              }
            >
              {DRAFT_KINDS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            <Select
              label="Verification status"
              value={draft.verification}
              onChange={(event) =>
                setDraft({ ...draft, verification: event.target.value })
              }
            >
              {EVIDENCE_VERIFICATIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </div>
          <Textarea
            label="Provenance information"
            value={draft.provenance}
            onChange={(event) =>
              setDraft({ ...draft, provenance: event.target.value })
            }
            placeholder="Where did this evidence come from, and how was it obtained?"
          />
          <Textarea
            label="Evidence notes"
            value={draft.notes}
            onChange={(event) =>
              setDraft({ ...draft, notes: event.target.value })
            }
            placeholder="Working notes about this evidence…"
          />
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add local draft
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
