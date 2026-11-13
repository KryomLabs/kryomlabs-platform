import { useState } from 'react';
import { CircleHelp, Plus } from 'lucide-react';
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
import type {
  ResearchPriority,
  ResearchQuestion,
  ResearchStatus,
} from '../../app/research.ts';
import {
  RESEARCH_DOMAINS,
  RESEARCH_PRIORITIES,
  RESEARCH_STATUSES,
} from '../../app/research.ts';
import {
  LocalDraftBadge,
  ResearchPriorityBadge,
  ResearchStatusBadge,
} from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

interface QuestionDraft {
  title: string;
  objective: string;
  domain: string;
  scope: string;
  priority: ResearchPriority;
  status: ResearchStatus;
  references: string;
}

const EMPTY_DRAFT: QuestionDraft = {
  title: '',
  objective: '',
  domain: RESEARCH_DOMAINS[0] ?? 'Other',
  scope: '',
  priority: 'medium',
  status: 'draft',
  references: '',
};

let draftCounter = 0;
function nextId() {
  draftCounter += 1;
  return `question-draft-${draftCounter}`;
}

export function ResearchQuestionsPage() {
  const [questions, setQuestions] = useState<ResearchQuestion[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<QuestionDraft>(EMPTY_DRAFT);
  const [titleError, setTitleError] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
    setTitleError(null);
    setModalOpen(true);
  }

  function openEdit(question: ResearchQuestion) {
    setEditingId(question.id);
    setDraft({
      title: question.title,
      objective: question.objective,
      domain: question.domain,
      scope: question.scope,
      priority: question.priority,
      status: question.status,
      references: question.references,
    });
    setTitleError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
    setTitleError(null);
  }

  function saveDraft() {
    if (draft.title.trim() === '') {
      setTitleError('Give the research question a title.');
      return;
    }
    if (editingId) {
      setQuestions((current) =>
        current.map((question) =>
          question.id === editingId
            ? { ...question, ...draft, title: draft.title.trim() }
            : question,
        ),
      );
    } else {
      setQuestions((current) => [
        ...current,
        { id: nextId(), ...draft, title: draft.title.trim() },
      ]);
    }
    closeModal();
  }

  function deleteQuestion(id: string) {
    setQuestions((current) => current.filter((question) => question.id !== id));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Research Questions"
        description="Organize the scientific questions under investigation. Drafts stay in this browser session and are never stored."
        actions={
          <>
            <Badge variant="neutral">Local drafts only</Badge>
            <Button size="sm" onClick={openCreate}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              New research question
            </Button>
          </>
        }
      >
        <Breadcrumbs items={breadcrumbsFor('/research/questions')} />
      </PageHeader>

      <ResearchNotice variant="local" title="Local drafts, no durable storage">
        <p>
          Questions created here exist only in local component state. Closing or
          reloading the page discards them.
        </p>
      </ResearchNotice>

      {questions.length === 0 ? (
        <Card className="p-0">
          <EmptyState
            icon={<CircleHelp aria-hidden="true" />}
            title="No research questions"
            description="No research questions have been drafted yet. Create one to start organizing an investigation."
            action={
              <Button variant="secondary" onClick={openCreate}>
                <Plus aria-hidden="true" className="h-4 w-4" />
                New research question
              </Button>
            }
          />
        </Card>
      ) : (
        <ul
          aria-label="Research question drafts"
          className="flex flex-col gap-4"
        >
          {questions.map((question) => (
            <li key={question.id}>
              <Card className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="text-base font-semibold text-primary">
                    {question.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <LocalDraftBadge />
                    <ResearchStatusBadge status={question.status} />
                    <ResearchPriorityBadge priority={question.priority} />
                  </div>
                </div>
                {question.objective ? (
                  <p className="text-sm text-secondary">{question.objective}</p>
                ) : null}
                <dl className="grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted">Scientific domain</dt>
                    <dd className="text-secondary">{question.domain}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Research scope</dt>
                    <dd className="text-secondary">
                      {question.scope || 'Not specified'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">
                      Related research references
                    </dt>
                    <dd className="text-secondary">
                      {question.references || 'None recorded'}
                    </dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openEdit(question)}
                  >
                    Edit draft
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteQuestion(question.id)}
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
        title={editingId ? 'Edit research question' : 'New research question'}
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
            label="Research question title"
            value={draft.title}
            error={titleError ?? undefined}
            onChange={(event) => {
              setDraft({ ...draft, title: event.target.value });
              if (titleError) {
                setTitleError(null);
              }
            }}
            placeholder="What should this investigation answer?"
          />
          <Textarea
            label="Research objective"
            value={draft.objective}
            onChange={(event) =>
              setDraft({ ...draft, objective: event.target.value })
            }
            placeholder="What would a good answer change or enable?"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Scientific domain"
              value={draft.domain}
              onChange={(event) =>
                setDraft({ ...draft, domain: event.target.value })
              }
            >
              {RESEARCH_DOMAINS.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </Select>
            <Select
              label="Priority"
              value={draft.priority}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  priority: event.target.value as ResearchPriority,
                })
              }
            >
              {RESEARCH_PRIORITIES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Research scope"
              value={draft.scope}
              onChange={(event) =>
                setDraft({ ...draft, scope: event.target.value })
              }
              placeholder="Exploratory, focused study, program-level…"
            />
            <Select
              label="Status"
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
            label="Related research references"
            value={draft.references}
            hint="Internal identifiers or working notes only. Do not enter citations as verified references."
            onChange={(event) =>
              setDraft({ ...draft, references: event.target.value })
            }
            placeholder="Related drafts, internal identifiers, working notes…"
          />
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Save draft changes' : 'Add local draft'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
