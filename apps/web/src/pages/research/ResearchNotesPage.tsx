import { useState } from 'react';
import { NotebookPen, Plus } from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
  Select,
  Textarea,
} from '@kryomlabs/ui';
import { cx } from '@kryomlabs/ui';
import { breadcrumbsFor } from '../../app/navigation.ts';
import type { ResearchNote } from '../../app/research.ts';
import { OBSERVATION_TYPES } from '../../app/research.ts';
import { LocalDraftBadge } from '../../components/research/ResearchBadges.tsx';
import { ResearchNotice } from '../../components/research/ResearchNotice.tsx';

let draftCounter = 0;
function nextId() {
  draftCounter += 1;
  return `note-draft-${draftCounter}`;
}

function blankNote(): ResearchNote {
  return {
    id: nextId(),
    title: '',
    project: '',
    observationType: OBSERVATION_TYPES[0] ?? 'Observation',
    sources: '',
    body: '',
  };
}

export function ResearchNotesPage() {
  const [notes, setNotes] = useState<ResearchNote[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = notes.find((note) => note.id === activeId) ?? null;

  function createNote() {
    const note = blankNote();
    setNotes((current) => [...current, note]);
    setActiveId(note.id);
  }

  function updateActive(patch: Partial<ResearchNote>) {
    if (!active) {
      return;
    }
    setNotes((current) =>
      current.map((note) =>
        note.id === active.id ? { ...note, ...patch } : note,
      ),
    );
  }

  function deleteActive() {
    if (!active) {
      return;
    }
    setNotes((current) => current.filter((note) => note.id !== active.id));
    setActiveId(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Research Notes"
        description="Capture observations and working notes. Editing is local only: nothing is saved automatically or synchronized."
        actions={
          <>
            <Badge variant="neutral">Local drafts only</Badge>
            <Button size="sm" onClick={createNote}>
              <Plus aria-hidden="true" className="h-4 w-4" />
              New note
            </Button>
          </>
        }
      >
        <Breadcrumbs items={breadcrumbsFor('/research/notes')} />
      </PageHeader>

      <ResearchNotice variant="local" title="No automatic saving">
        <p>
          Notes exist only in local component state. There is no automatic
          saving, cloud synchronization, or backend storage.
        </p>
      </ResearchNotice>

      {notes.length === 0 ? (
        <Card className="p-0">
          <EmptyState
            icon={<NotebookPen aria-hidden="true" />}
            title="No research notes"
            description="No notes have been written yet. Create one to start capturing observations."
            action={
              <Button variant="secondary" onClick={createNote}>
                <Plus aria-hidden="true" className="h-4 w-4" />
                New note
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <section aria-label="Note drafts">
            <ul className="flex flex-col gap-2">
              {notes.map((note) => {
                const selected = note.id === activeId;
                return (
                  <li key={note.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(note.id)}
                      aria-current={selected ? 'true' : undefined}
                      className={cx(
                        'w-full rounded-md border px-3 py-2 text-left motion-safe:transition-colors',
                        selected
                          ? 'border-accent bg-raised'
                          : 'border-line bg-surface hover:border-muted',
                      )}
                    >
                      <span className="block truncate text-sm font-medium text-primary">
                        {note.title.trim() || 'Untitled note'}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {note.observationType} · Local draft
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-label="Note editor">
            {active ? (
              <Card className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-primary">
                    {active.title.trim() || 'Untitled note'}
                  </h2>
                  <LocalDraftBadge />
                </div>
                <Input
                  label="Note title"
                  value={active.title}
                  onChange={(event) =>
                    updateActive({ title: event.target.value })
                  }
                  placeholder="Give the note a working title…"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Research project association"
                    value={active.project}
                    onChange={(event) =>
                      updateActive({ project: event.target.value })
                    }
                    placeholder="Which project does this belong to?"
                  />
                  <Select
                    label="Observation type"
                    value={active.observationType}
                    onChange={(event) =>
                      updateActive({ observationType: event.target.value })
                    }
                  >
                    {OBSERVATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </div>
                <Input
                  label="Related source references"
                  value={active.sources}
                  hint="Internal references only. No sources are connected."
                  onChange={(event) =>
                    updateActive({ sources: event.target.value })
                  }
                  placeholder="Related drafts or working references…"
                />
                <Textarea
                  label="Note body"
                  rows={8}
                  value={active.body}
                  onChange={(event) =>
                    updateActive({ body: event.target.value })
                  }
                  placeholder="Write the observation, idea, or working note…"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-muted">
                    {active.body.length === 1
                      ? '1 character'
                      : `${active.body.length} characters`}{' '}
                    · Draft state, not saved
                  </p>
                  <Button variant="ghost" size="sm" onClick={deleteActive}>
                    Discard note
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="p-0">
                <EmptyState
                  icon={<NotebookPen aria-hidden="true" />}
                  title="Select a note to edit"
                  description="Choose a draft from the list, or create a new note."
                  action={
                    <Button variant="secondary" onClick={createNote}>
                      <Plus aria-hidden="true" className="h-4 w-4" />
                      New note
                    </Button>
                  }
                />
              </Card>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
