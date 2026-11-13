import { useState } from 'react';
import { ClipboardList, Plus } from 'lucide-react';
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
import type { InvestigationPlan, ResearchStatus } from '../../app/research.ts';
import { RESEARCH_STATUSES } from '../../app/research.ts';
import {
  LocalDraftBadge,
  ResearchStatusBadge,
} from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

interface PlanDraft {
  objective: string;
  question: string;
  methodology: string;
  steps: string;
  resources: string;
  expectedObservations: string;
  validationCriteria: string;
  status: ResearchStatus;
}

const EMPTY_DRAFT: PlanDraft = {
  objective: '',
  question: '',
  methodology: '',
  steps: '',
  resources: '',
  expectedObservations: '',
  validationCriteria: '',
  status: 'draft',
};

let draftCounter = 0;
function nextId() {
  draftCounter += 1;
  return `plan-draft-${draftCounter}`;
}

function stepsList(steps: string): string[] {
  return steps
    .split('\n')
    .map((step) => step.trim())
    .filter((step) => step !== '');
}

export function InvestigationPlansPage() {
  const [plans, setPlans] = useState<InvestigationPlan[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<PlanDraft>(EMPTY_DRAFT);
  const [objectiveError, setObjectiveError] = useState<string | null>(null);

  function openCreate() {
    setDraft(EMPTY_DRAFT);
    setObjectiveError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setObjectiveError(null);
  }

  function saveDraft() {
    if (draft.objective.trim() === '') {
      setObjectiveError('Give the investigation an objective.');
      return;
    }
    setPlans((current) => [
      ...current,
      { id: nextId(), ...draft, objective: draft.objective.trim() },
    ]);
    closeModal();
  }

  function deletePlan(id: string) {
    setPlans((current) => current.filter((plan) => plan.id !== id));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Investigation Plans"
        description="Draft structured investigation plans. Planning only: no experiments or computational jobs are executed."
        actions={
          <>
            <Badge variant="neutral">Local drafts only</Badge>
            <Button size="sm" onClick={openCreate}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              New investigation plan
            </Button>
          </>
        }
      >
        <Breadcrumbs items={breadcrumbsFor('/research/investigations')} />
      </PageHeader>

      <ResearchNotice variant="caution" title="Planning interface only">
        <p>
          Plans drafted here are documents, not executions. The platform runs no
          experiments and submits no computational jobs.
        </p>
      </ResearchNotice>

      {plans.length === 0 ? (
        <Card className="p-0">
          <EmptyState
            icon={<ClipboardList aria-hidden="true" />}
            title="No investigation plans"
            description="No investigation plans have been drafted yet. Create one to start structuring methodology, steps, and validation criteria."
            action={
              <Button variant="secondary" onClick={openCreate}>
                <Plus aria-hidden="true" className="h-4 w-4" />
                New investigation plan
              </Button>
            }
          />
        </Card>
      ) : (
        <ul
          aria-label="Investigation plan drafts"
          className="flex flex-col gap-4"
        >
          {plans.map((plan) => (
            <li key={plan.id}>
              <Card className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="max-w-2xl text-base font-semibold text-primary">
                    {plan.objective}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <LocalDraftBadge />
                    <ResearchStatusBadge status={plan.status} />
                  </div>
                </div>
                <dl className="grid gap-2 text-sm sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">
                      Research question association
                    </dt>
                    <dd className="text-secondary">
                      {plan.question || 'Not linked'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">Proposed methodology</dt>
                    <dd className="text-secondary">
                      {plan.methodology || 'Not specified'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">Steps</dt>
                    <dd className="text-secondary">
                      {stepsList(plan.steps).length === 0 ? (
                        'No steps recorded'
                      ) : (
                        <ol className="mt-1 flex list-decimal flex-col gap-1 pl-5">
                          {stepsList(plan.steps).map((step, index) => (
                            <li key={`${plan.id}-step-${index}`}>{step}</li>
                          ))}
                        </ol>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Required resources</dt>
                    <dd className="text-secondary">
                      {plan.resources || 'None recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      Expected observations
                    </dt>
                    <dd className="text-secondary">
                      {plan.expectedObservations || 'None recorded'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">Validation criteria</dt>
                    <dd className="text-secondary">
                      {plan.validationCriteria || 'None recorded'}
                    </dd>
                  </div>
                </dl>
                <div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deletePlan(plan.id)}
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
        title="New investigation plan"
        description="Draft only. Nothing is saved to a backend, and nothing is executed."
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
            label="Investigation objective"
            value={draft.objective}
            error={objectiveError ?? undefined}
            onChange={(event) => {
              setDraft({ ...draft, objective: event.target.value });
              if (objectiveError) {
                setObjectiveError(null);
              }
            }}
            placeholder="What should this investigation establish?"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Research question association"
              value={draft.question}
              onChange={(event) =>
                setDraft({ ...draft, question: event.target.value })
              }
              placeholder="Which question does this plan address?"
            />
            <Select
              label="Planning status"
              value={draft.status}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  status: event.target.value as ResearchStatus,
                })
              }
            >
              {RESEARCH_STATUSES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <Textarea
            label="Proposed methodology"
            value={draft.methodology}
            onChange={(event) =>
              setDraft({ ...draft, methodology: event.target.value })
            }
            placeholder="Describe the proposed methods…"
          />
          <Textarea
            label="Steps"
            value={draft.steps}
            hint="One step per line."
            onChange={(event) =>
              setDraft({ ...draft, steps: event.target.value })
            }
            placeholder={'Step one\nStep two\nStep three'}
          />
          <Textarea
            label="Required resources"
            value={draft.resources}
            onChange={(event) =>
              setDraft({ ...draft, resources: event.target.value })
            }
            placeholder="Instrumentation, data, compute, collaborators…"
          />
          <Textarea
            label="Expected observations"
            value={draft.expectedObservations}
            onChange={(event) =>
              setDraft({ ...draft, expectedObservations: event.target.value })
            }
            placeholder="What should be observed if the plan succeeds?"
          />
          <Textarea
            label="Validation criteria"
            value={draft.validationCriteria}
            onChange={(event) =>
              setDraft({ ...draft, validationCriteria: event.target.value })
            }
            placeholder="How will the outcome be judged?"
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
