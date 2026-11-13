import { useState } from 'react';
import { Lightbulb, Plus } from 'lucide-react';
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
  Textarea,
} from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import type { Hypothesis, HypothesisValidation } from '../../app/research.ts';
import { HYPOTHESIS_VALIDATIONS } from '../../app/research.ts';
import {
  HypothesisValidationBadge,
  LocalDraftBadge,
} from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

interface HypothesisDraft {
  statement: string;
  question: string;
  supporting: string;
  contradicting: string;
  assumptions: string;
  expectedObservations: string;
  validation: HypothesisValidation;
}

const EMPTY_DRAFT: HypothesisDraft = {
  statement: '',
  question: '',
  supporting: '',
  contradicting: '',
  assumptions: '',
  expectedObservations: '',
  validation: 'untested',
};

let draftCounter = 0;
function nextId() {
  draftCounter += 1;
  return `hypothesis-draft-${draftCounter}`;
}

export function HypothesisWorkspacePage() {
  const [hypotheses, setHypotheses] = useState<Hypothesis[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<HypothesisDraft>(EMPTY_DRAFT);
  const [statementError, setStatementError] = useState<string | null>(null);

  function openCreate() {
    setDraft(EMPTY_DRAFT);
    setStatementError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setStatementError(null);
  }

  function saveDraft() {
    if (draft.statement.trim() === '') {
      setStatementError('State the hypothesis before saving the draft.');
      return;
    }
    setHypotheses((current) => [
      ...current,
      { id: nextId(), ...draft, statement: draft.statement.trim() },
    ]);
    closeModal();
  }

  function deleteHypothesis(id: string) {
    setHypotheses((current) =>
      current.filter((hypothesis) => hypothesis.id !== id),
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Hypothesis Workspace"
        description="Organize scientific hypotheses with their evidence, assumptions, and validation status. Drafts stay in this browser session."
        actions={
          <>
            <Badge variant="neutral">Local drafts only</Badge>
            <Button size="sm" onClick={openCreate}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              New hypothesis
            </Button>
          </>
        }
      >
        <Breadcrumbs items={breadcrumbsFor('/research/hypotheses')} />
      </PageHeader>

      <ResearchNotice
        variant="caution"
        title="A hypothesis is not a validated scientific discovery"
      >
        <p>
          Entries on this page are working drafts under investigation. Nothing
          here has been validated, and no validation is performed by the
          platform.
        </p>
      </ResearchNotice>

      {hypotheses.length === 0 ? (
        <Card className="p-0">
          <EmptyState
            icon={<Lightbulb aria-hidden="true" />}
            title="No hypotheses"
            description="No hypotheses have been drafted yet. Create one to start organizing supporting and contradicting evidence."
            action={
              <Button variant="secondary" onClick={openCreate}>
                <Plus aria-hidden="true" className="h-4 w-4" />
                New hypothesis
              </Button>
            }
          />
        </Card>
      ) : (
        <ul aria-label="Hypothesis drafts" className="flex flex-col gap-4">
          {hypotheses.map((hypothesis) => (
            <li key={hypothesis.id}>
              <Card className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="max-w-2xl text-base font-semibold text-primary">
                    {hypothesis.statement}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <LocalDraftBadge />
                    <HypothesisValidationBadge
                      validation={hypothesis.validation}
                    />
                  </div>
                </div>
                <dl className="grid gap-2 text-sm sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">
                      Related research question
                    </dt>
                    <dd className="text-secondary">
                      {hypothesis.question || 'Not linked'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Supporting evidence</dt>
                    <dd className="text-secondary">
                      {hypothesis.supporting || 'None recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      Contradicting evidence
                    </dt>
                    <dd className="text-secondary">
                      {hypothesis.contradicting || 'None recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Assumptions</dt>
                    <dd className="text-secondary">
                      {hypothesis.assumptions || 'None recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      Expected observations
                    </dt>
                    <dd className="text-secondary">
                      {hypothesis.expectedObservations || 'None recorded'}
                    </dd>
                  </div>
                </dl>
                <div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteHypothesis(hypothesis.id)}
                  >
                    Discard
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title="New hypothesis"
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
          <Textarea
            label="Hypothesis statement"
            value={draft.statement}
            error={statementError ?? undefined}
            onChange={(event) => {
              setDraft({ ...draft, statement: event.target.value });
              if (statementError) {
                setStatementError(null);
              }
            }}
            placeholder="State the hypothesis plainly, as a testable claim…"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Related research question"
              value={draft.question}
              onChange={(event) =>
                setDraft({ ...draft, question: event.target.value })
              }
              placeholder="Which question does this address?"
            />
            <Select
              label="Validation status"
              value={draft.validation}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  validation: event.target.value as HypothesisValidation,
                })
              }
            >
              {HYPOTHESIS_VALIDATIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label="Supporting evidence"
              value={draft.supporting}
              onChange={(event) =>
                setDraft({ ...draft, supporting: event.target.value })
              }
              placeholder="Evidence that supports the hypothesis…"
            />
            <Textarea
              label="Contradicting evidence"
              value={draft.contradicting}
              onChange={(event) =>
                setDraft({ ...draft, contradicting: event.target.value })
              }
              placeholder="Evidence that contradicts the hypothesis…"
            />
          </div>
          <Textarea
            label="Assumptions"
            value={draft.assumptions}
            onChange={(event) =>
              setDraft({ ...draft, assumptions: event.target.value })
            }
            placeholder="What must be true for this hypothesis to hold?"
          />
          <Textarea
            label="Expected observations"
            value={draft.expectedObservations}
            onChange={(event) =>
              setDraft({ ...draft, expectedObservations: event.target.value })
            }
            placeholder="What should be observed if the hypothesis holds?"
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
