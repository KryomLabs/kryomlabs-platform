import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@kryomlabs/ui';
import App from '../../App.tsx';

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

function setup(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>,
  );
}

function sectionNav() {
  return screen.getByRole('navigation', { name: 'Research sections' });
}

function primaryNav() {
  return screen.getByRole('navigation', { name: 'Primary' });
}

describe('Research Workspace routes', () => {
  const routes: Array<[string, string]> = [
    ['/research', 'Research Workspace'],
    ['/research/questions', 'Research Questions'],
    ['/research/sources', 'Source Discovery'],
    ['/research/evidence', 'Evidence Collection'],
    ['/research/notes', 'Research Notes'],
    ['/research/hypotheses', 'Hypothesis Workspace'],
    ['/research/investigations', 'Investigation Plans'],
    ['/research/briefs', 'Research Briefs'],
  ];

  for (const [path, heading] of routes) {
    it(`renders ${path}`, () => {
      setup(path);
      expect(
        within(screen.getByRole('main')).getByRole('heading', {
          name: heading,
        }),
      ).toBeInTheDocument();
    });
  }

  it('exposes every section in the workspace navigation', () => {
    setup('/research');
    const nav = sectionNav();
    const expected: Array<[string, string]> = [
      ['Overview', '/research'],
      ['Questions', '/research/questions'],
      ['Sources', '/research/sources'],
      ['Evidence', '/research/evidence'],
      ['Notes', '/research/notes'],
      ['Hypotheses', '/research/hypotheses'],
      ['Investigations', '/research/investigations'],
      ['Briefs', '/research/briefs'],
    ];
    for (const [label, href] of expected) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      );
    }
  });

  it('marks only the current section active', () => {
    setup('/research/evidence');
    const nav = sectionNav();
    expect(within(nav).getByRole('link', { name: 'Evidence' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      within(nav).getByRole('link', { name: 'Overview' }),
    ).not.toHaveAttribute('aria-current');
  });

  it('keeps the sidebar Research Workspace entry active on sub-routes', () => {
    setup('/research/evidence');
    expect(
      within(primaryNav()).getByRole('link', { name: /research workspace/i }),
    ).toHaveAttribute('aria-current', 'page');
  });

  it('shows research breadcrumbs on sub-routes', () => {
    setup('/research/questions');
    const crumbs = within(screen.getByRole('main')).getAllByRole('navigation', {
      name: 'Breadcrumb',
    });
    expect(crumbs.length).toBeGreaterThan(0);
    const trail = crumbs[0];
    expect(
      within(trail!).getByRole('link', { name: 'Command Center' }),
    ).toHaveAttribute('href', '/');
    expect(
      within(trail!).getByRole('link', { name: 'Research Workspace' }),
    ).toHaveAttribute('href', '/research');
    expect(within(trail!).getByText('Research Questions')).toBeInTheDocument();
  });

  it('renders not-found for unknown research sub-routes', () => {
    setup('/research/does-not-exist');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });
});

describe('Research Overview', () => {
  it('summarizes zero connected records honestly', () => {
    setup('/research');
    expect(screen.getByText('Open research questions')).toBeInTheDocument();
    expect(screen.getByText('Connected sources')).toBeInTheDocument();
    expect(screen.getByText('Evidence records')).toBeInTheDocument();
    expect(screen.getByText('No research projects')).toBeInTheDocument();
    expect(screen.getByText('No research activity')).toBeInTheDocument();
    expect(
      screen.getByText(/interface only, no stored records/i),
    ).toBeInTheDocument();
  });

  it('links workflow stages to their sections', () => {
    setup('/research');
    const workflow = screen.getByRole('region', { name: 'Research workflow' });
    expect(
      within(workflow).getByRole('link', { name: /questions/i }),
    ).toHaveAttribute('href', '/research/questions');
    expect(
      within(workflow).getByRole('link', { name: /briefs/i }),
    ).toHaveAttribute('href', '/research/briefs');
  });

  it('navigates through quick actions to real sections', () => {
    setup('/research');
    fireEvent.click(screen.getByRole('button', { name: /discover sources/i }));
    expect(
      screen.getByRole('heading', { name: 'Source Discovery' }),
    ).toBeInTheDocument();
  });
});

describe('Research Questions', () => {
  it('shows an empty state with no invented questions', () => {
    setup('/research/questions');
    expect(screen.getByText('No research questions')).toBeInTheDocument();
    expect(
      screen.getByText(/local drafts, no durable storage/i),
    ).toBeInTheDocument();
  });

  it('requires a title before saving a draft', () => {
    setup('/research/questions');
    fireEvent.click(
      screen.getAllByRole('button', { name: /new research question/i })[0]!,
    );
    const dialog = screen.getByRole('dialog');
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(
      within(dialog).getByText('Give the research question a title.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Local draft')).not.toBeInTheDocument();
  });

  it('creates, edits, and discards local drafts', () => {
    setup('/research/questions');
    fireEvent.click(
      screen.getAllByRole('button', { name: /new research question/i })[0]!,
    );
    let dialog = screen.getByRole('dialog');
    fireEvent.change(
      within(dialog).getByLabelText(/research question title/i),
      { target: { value: 'How does sample state behave?' } },
    );
    fireEvent.change(within(dialog).getByLabelText(/research objective/i), {
      target: { value: 'Understand local draft interactions.' },
    });
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );

    expect(
      screen.getByRole('heading', { name: 'How does sample state behave?' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Local draft')).toBeInTheDocument();
    expect(
      screen.getByText('Understand local draft interactions.'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /edit draft/i }));
    dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByLabelText(/research question title/i),
    ).toHaveValue('How does sample state behave?');
    fireEvent.change(
      within(dialog).getByLabelText(/research question title/i),
      { target: { value: 'Revised question title' } },
    );
    fireEvent.click(
      within(dialog).getByRole('button', { name: /save draft changes/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Revised question title' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /discard/i }));
    expect(screen.getByText('No research questions')).toBeInTheDocument();
  });

  it('closes the modal without saving on cancel', () => {
    setup('/research/questions');
    fireEvent.click(
      screen.getAllByRole('button', { name: /new research question/i })[0]!,
    );
    const dialog = screen.getByRole('dialog');
    fireEvent.change(
      within(dialog).getByLabelText(/research question title/i),
      {
        target: { value: 'Unsaved draft' },
      },
    );
    fireEvent.click(within(dialog).getByRole('button', { name: /cancel/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('No research questions')).toBeInTheDocument();
  });
});

describe('Source Discovery', () => {
  it('states that external discovery is not connected', () => {
    setup('/research/sources');
    expect(
      screen.getByText(/external source discovery is not connected yet/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no search on this page has queried arxiv, openalex/i),
    ).toBeInTheDocument();
  });

  it('labels every record as an illustrative sample', () => {
    setup('/research/sources');
    expect(screen.getByText('3 sample records')).toBeInTheDocument();
    expect(screen.getAllByText('Sample').length).toBeGreaterThanOrEqual(3);
    expect(
      screen.getAllByText(/not a real publication/i).length,
    ).toBeGreaterThan(0);
  });

  it('filters sample records by search query', () => {
    setup('/research/sources');
    fireEvent.change(screen.getByLabelText(/search sources/i), {
      target: { value: 'dataset' },
    });
    expect(screen.getByText('1 sample record')).toBeInTheDocument();
    expect(
      screen.getByText('Sample record: illustrative dataset entry'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Sample record: illustrative journal entry'),
    ).not.toBeInTheDocument();
  });

  it('filters by source type and domain', () => {
    setup('/research/sources');
    fireEvent.change(screen.getByLabelText(/source type/i), {
      target: { value: 'Preprint' },
    });
    expect(screen.getByText('1 sample record')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/scientific domain/i), {
      target: { value: 'Biology' },
    });
    expect(screen.getByText('No sample records match')).toBeInTheDocument();
  });

  it('clears search and filters back to the full sample list', () => {
    setup('/research/sources');
    fireEvent.change(screen.getByLabelText(/search sources/i), {
      target: { value: 'nothing matches this' },
    });
    expect(screen.getByText('No sample records match')).toBeInTheDocument();
    fireEvent.click(
      screen.getAllByRole('button', { name: /clear search and filters/i })[0]!,
    );
    expect(screen.getByText('3 sample records')).toBeInTheDocument();
  });
});

describe('Evidence Collection', () => {
  it('keeps evidence categories strictly separate', () => {
    setup('/research/evidence');
    expect(
      screen.getByText(/evidence categories are kept strictly separate/i),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('tab', { name: 'Verified source evidence' }),
    );
    expect(screen.getByText('No verified source evidence')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('tab', { name: 'AI-generated interpretations' }),
    );
    expect(
      screen.getByText('No AI-generated interpretations'),
    ).toBeInTheDocument();
  });

  it('adds drafts only as researcher content, never as verified', () => {
    setup('/research/evidence');
    fireEvent.click(
      screen.getAllByRole('button', { name: /add evidence draft/i })[0]!,
    );
    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).queryByRole('option', {
        name: 'Verified source evidence',
      }),
    ).not.toBeInTheDocument();
    fireEvent.change(within(dialog).getByLabelText(/evidence title/i), {
      target: { value: 'Local observation draft' },
    });
    fireEvent.change(within(dialog).getByLabelText(/evidence category/i), {
      target: { value: 'unverified-claim' },
    });
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(screen.getByText('Unverified claim')).toBeInTheDocument();
    expect(screen.getByText('Local observation draft')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('tab', { name: 'Verified source evidence' }),
    );
    expect(screen.getByText('No verified source evidence')).toBeInTheDocument();
    expect(
      screen.queryByText('Local observation draft'),
    ).not.toBeInTheDocument();
  });
});

describe('Research Notes', () => {
  it('states that notes are not saved or synchronized', () => {
    setup('/research/notes');
    expect(screen.getByText('No research notes')).toBeInTheDocument();
    expect(screen.getByText('No automatic saving')).toBeInTheDocument();
  });

  it('creates and edits notes in local state', () => {
    setup('/research/notes');
    fireEvent.click(screen.getAllByRole('button', { name: /new note/i })[0]!);
    fireEvent.change(screen.getByLabelText(/note title/i), {
      target: { value: 'Working note one' },
    });
    fireEvent.change(screen.getByLabelText(/note body/i), {
      target: { value: 'Some observations.' },
    });
    expect(screen.getByText(/18 characters/)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /working note one/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /discard note/i }));
    expect(screen.getByText('No research notes')).toBeInTheDocument();
  });
});

describe('Hypothesis Workspace', () => {
  it('states that hypotheses are not validated discoveries', () => {
    setup('/research/hypotheses');
    expect(screen.getByText('No hypotheses')).toBeInTheDocument();
    expect(
      screen.getByText(/a hypothesis is not a validated scientific discovery/i),
    ).toBeInTheDocument();
  });

  it('requires a statement and records a validation status', () => {
    setup('/research/hypotheses');
    fireEvent.click(
      screen.getAllByRole('button', { name: /new hypothesis/i })[0]!,
    );
    const dialog = screen.getByRole('dialog');
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(
      within(dialog).getByText('State the hypothesis before saving the draft.'),
    ).toBeInTheDocument();

    fireEvent.change(within(dialog).getByLabelText(/hypothesis statement/i), {
      target: { value: 'Local drafts render as cards.' },
    });
    fireEvent.change(within(dialog).getByLabelText(/validation status/i), {
      target: { value: 'under-investigation' },
    });
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Local drafts render as cards.' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Under investigation')).toBeInTheDocument();
  });
});

describe('Investigation Plans', () => {
  it('states that plans are never executed', () => {
    setup('/research/investigations');
    expect(screen.getByText('No investigation plans')).toBeInTheDocument();
    expect(screen.getByText(/planning interface only/i)).toBeInTheDocument();
  });

  it('requires an objective and renders steps as a list', () => {
    setup('/research/investigations');
    fireEvent.click(
      screen.getAllByRole('button', { name: /new investigation plan/i })[0]!,
    );
    const dialog = screen.getByRole('dialog');
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(
      within(dialog).getByText('Give the investigation an objective.'),
    ).toBeInTheDocument();

    fireEvent.change(
      within(dialog).getByLabelText(/investigation objective/i),
      { target: { value: 'Validate local draft rendering' } },
    );
    fireEvent.change(within(dialog).getByLabelText(/^steps/i), {
      target: { value: 'Draft a plan\nReview the list' },
    });
    fireEvent.click(
      within(dialog).getByRole('button', { name: /add local draft/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Validate local draft rendering' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Draft a plan')).toBeInTheDocument();
    expect(screen.getByText('Review the list')).toBeInTheDocument();
  });
});

describe('Research Briefs', () => {
  it('presents a sample template with section navigation', () => {
    setup('/research/briefs');
    expect(
      screen.getByText(/sample template, no research content/i),
    ).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Brief sections' });
    expect(within(nav).getAllByRole('button')).toHaveLength(12);
    expect(
      screen.getByRole('heading', { name: 'Research question' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Template')).toBeInTheDocument();
  });

  it('switches sections and keeps per-section local drafts', () => {
    setup('/research/briefs');
    const nav = screen.getByRole('navigation', { name: 'Brief sections' });
    fireEvent.click(within(nav).getByRole('button', { name: /limitations/i }));
    expect(
      screen.getByRole('heading', { name: 'Limitations' }),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/local draft for limitations/i), {
      target: { value: 'Local limitation draft.' },
    });
    expect(screen.getByText('Local draft, not saved')).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole('button', { name: /references/i }));
    expect(
      screen.getByRole('heading', { name: 'References' }),
    ).toBeInTheDocument();
    fireEvent.click(within(nav).getByRole('button', { name: /limitations/i }));
    expect(screen.getByLabelText(/local draft for limitations/i)).toHaveValue(
      'Local limitation draft.',
    );
  });

  it('links to the separate global briefs module', () => {
    setup('/research/briefs');
    fireEvent.click(
      screen.getByRole('link', { name: /research briefs library/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Research Briefs' }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('main')).getByText('Planned'),
    ).toBeInTheDocument();
  });
});

describe('Research Workspace theme and regression', () => {
  it('toggles the theme from a research page', () => {
    setup('/research/notes');
    fireEvent.click(
      screen.getByRole('button', { name: /switch to light theme/i }),
    );
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
  });

  it('keeps the global briefs route functional', () => {
    setup('/briefs');
    expect(
      screen.getByRole('heading', { name: 'Research Briefs' }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('main')).getByText('Planned'),
    ).toBeInTheDocument();
  });

  it('keeps the Command Center intact', () => {
    setup('/');
    expect(
      screen.getByRole('heading', { name: 'Command Center' }),
    ).toBeInTheDocument();
    expect(screen.getByText('No recent activity')).toBeInTheDocument();
  });
});
