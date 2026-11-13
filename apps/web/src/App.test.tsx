import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@kryomlabs/ui';
import App from './App.tsx';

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

describe('App shell', () => {
  it('renders brand, navigation, and header', () => {
    setup();
    expect(screen.getByRole('link', { name: /kryomlabs/i })).toHaveAttribute(
      'href',
      '/',
    );
    expect(
      screen.getByRole('navigation', { name: 'Primary' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /open navigation/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Search (coming soon)' }),
    ).toBeInTheDocument();
  });

  it('exposes every module route as a navigation link', () => {
    setup();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const expected: Array<[string, string]> = [
      ['Command Center', '/'],
      ['Research Workspace', '/research'],
      ['Research Programs', '/programs'],
      ['Scientific Divisions', '/divisions'],
      ['Knowledge & Evidence', '/knowledge'],
      ['Research Briefs', '/briefs'],
      ['Publications & IP', '/publications'],
      ['Experiments', '/experiments'],
      ['Computational Lab', '/computational-lab'],
      ['USIS', '/usis'],
      ['Engineering Workspace', '/engineering'],
      ['Governance & Security', '/governance'],
      ['Administration', '/administration'],
    ];
    for (const [label, href] of expected) {
      expect(
        within(nav).getByRole('link', { name: new RegExp(label) }),
      ).toHaveAttribute('href', href);
    }
  });

  it('marks only the current route active', () => {
    setup('/programs');
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(
      within(nav).getByRole('link', { name: /research programs/i }),
    ).toHaveAttribute('aria-current', 'page');
    expect(
      within(nav).getByRole('link', { name: /command center/i }),
    ).not.toHaveAttribute('aria-current');
  });

  it('opens and closes the sidebar', () => {
    setup();
    const sidebar = screen.getByRole('complementary', { name: 'Primary' });
    const header = screen.getByRole('banner');
    expect(sidebar.className).toContain('invisible');
    fireEvent.click(
      within(header).getByRole('button', { name: /open navigation/i }),
    );
    expect(sidebar.className).toContain('translate-x-0');
    expect(sidebar.className).not.toContain('invisible');
    fireEvent.click(
      within(header).getByRole('button', { name: /close navigation/i }),
    );
    expect(sidebar.className).toContain('invisible');
  });

  it('closes the sidebar after navigating', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /open navigation/i }));
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    fireEvent.click(within(nav).getByRole('link', { name: /usis/i }));
    expect(
      screen.getByRole('complementary', { name: 'Primary' }).className,
    ).toContain('invisible');
    expect(screen.getByRole('heading', { name: 'USIS' })).toBeInTheDocument();
  });

  it('toggles the theme from the header', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: /switch to light theme/i }),
    );
    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('explains that search is not available yet', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: 'Search (coming soon)' }),
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Search is not available yet')).toBeInTheDocument();
  });
});

describe('Brand', () => {
  it('renders the official mark with the wordmark', () => {
    setup();
    const brand = screen.getByRole('link', { name: /kryomlabs/i });
    const mark = brand.querySelector('img');
    expect(mark).not.toBeNull();
    expect(mark).toHaveAttribute('src', '/brand/kryomlabs-mark.png');
    expect(mark).toHaveAttribute('alt', '');
    expect(mark.className).toContain('object-contain');
    expect(within(brand).getByText('KryomLabs')).toBeInTheDocument();
    expect(within(brand).getByText('Command Center')).toBeInTheDocument();
  });
});

describe('Command Center', () => {
  it('renders honest platform status without invented metrics', () => {
    setup();
    expect(
      screen.getByRole('heading', { name: 'Command Center' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/initial development stage/i)).toBeInTheDocument();
    expect(
      screen.getByText('No compute backends connected.'),
    ).toBeInTheDocument();
    expect(screen.getByText('No findings curated yet.')).toBeInTheDocument();
    expect(
      screen.getByText(/Stages are not yet automated\./),
    ).toBeInTheDocument();
    expect(screen.getByText('No recent activity')).toBeInTheDocument();
  });

  it('navigates through quick actions to real routes', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: /open research workspace/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Research Workspace' }),
    ).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(
      within(nav).getByRole('link', { name: /research workspace/i }),
    ).toHaveAttribute('aria-current', 'page');
  });
});

describe('Module placeholders', () => {
  it('states in-development status honestly', () => {
    setup('/programs');
    expect(
      screen.getByRole('heading', { name: 'Research Programs' }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('main')).getByText('In development'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/nothing here is operational yet/i),
    ).toBeInTheDocument();
  });

  it('renders the Research Workspace overview instead of a placeholder', () => {
    setup('/research');
    expect(
      screen.getByRole('heading', { name: 'Research Workspace' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Research status summary' }),
    ).toBeInTheDocument();
    expect(screen.getByText('No research projects')).toBeInTheDocument();
  });

  it('states planned status honestly without overstating USIS', () => {
    setup('/usis');
    expect(screen.getByRole('heading', { name: 'USIS' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('main')).getByText('Planned'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no usis engines are operational/i),
    ).toBeInTheDocument();
  });

  it('returns to the Command Center', () => {
    setup('/governance');
    fireEvent.click(
      screen.getByRole('button', { name: /back to command center/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Command Center' }),
    ).toBeInTheDocument();
  });
});

describe('Not found', () => {
  it('renders for unknown routes with a way home', () => {
    setup('/does-not-exist');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /back to command center/i }),
    );
    expect(
      screen.getByRole('heading', { name: 'Command Center' }),
    ).toBeInTheDocument();
  });
});
