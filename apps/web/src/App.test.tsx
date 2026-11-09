import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { ThemeProvider } from '@kryomlabs/ui';
import App from './App.tsx';

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

function setup() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('renders the platform heading on the index route', () => {
    setup();
    expect(
      screen.getByRole('heading', { name: 'Research Platform' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Design system foundation for v0\.1\.0/),
    ).toBeInTheDocument();
    expect(screen.getByText('KryomLabs')).toBeInTheDocument();
  });

  it('toggles the theme from the header action', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: /switch to light theme/i }),
    );
    expect(
      screen.getByRole('button', { name: /switch to dark theme/i }),
    ).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
