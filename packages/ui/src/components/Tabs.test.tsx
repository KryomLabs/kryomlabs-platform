import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tab, TabPanel, Tabs, TabsList } from './Tabs.tsx';

function setup() {
  return render(
    <Tabs defaultValue="a">
      <TabsList label="Example">
        <Tab value="a">First</Tab>
        <Tab value="b">Second</Tab>
      </TabsList>
      <TabPanel value="a">Panel A</TabPanel>
      <TabPanel value="b">Panel B</TabPanel>
    </Tabs>,
  );
}

describe('Tabs', () => {
  it('shows the default panel', () => {
    setup();
    expect(screen.getByText('Panel A')).toBeInTheDocument();
    expect(screen.queryByText('Panel B')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  it('switches panels on click', () => {
    setup();
    fireEvent.click(screen.getByRole('tab', { name: 'Second' }));
    expect(screen.getByText('Panel B')).toBeInTheDocument();
    expect(screen.queryByText('Panel A')).not.toBeInTheDocument();
  });

  it('moves selection with arrow keys', () => {
    setup();
    screen.getByRole('tab', { name: 'First' }).focus();
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
    const second = screen.getByRole('tab', { name: 'Second' });
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(second).toHaveFocus();
    expect(screen.getByText('Panel B')).toBeInTheDocument();
  });
});
