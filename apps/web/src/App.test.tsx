import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from './App.tsx';

describe('App', () => {
  it('renders the platform heading on the index route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Research Platform' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Foundation scaffold for v0\.1\.0/),
    ).toBeInTheDocument();
  });
});
