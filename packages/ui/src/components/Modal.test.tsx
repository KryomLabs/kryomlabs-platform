import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal.tsx';

function Harness({
  dismissable,
  onClose,
}: {
  dismissable?: boolean;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open settings</button>
      <p>Background content</p>
      <Modal
        open={open}
        onClose={() => {
          onClose?.();
          setOpen(false);
        }}
        title="Settings"
        dismissable={dismissable}
      >
        <button>First action</button>
        <button>Second action</button>
      </Modal>
    </>
  );
}

function Nested() {
  const [outer, setOuter] = useState(true);
  const [inner, setInner] = useState(true);
  return (
    <>
      <Modal open={outer} onClose={() => setOuter(false)} title="Outer">
        Outer body
      </Modal>
      <Modal open={inner} onClose={() => setInner(false)} title="Inner">
        Inner body
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('renders nothing when closed', () => {
    render(
      <Modal open={false} onClose={() => {}} title="Settings">
        Body
      </Modal>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders an accessible dialog when open', () => {
    render(
      <Modal open onClose={() => {}} title="Settings">
        Body
      </Modal>,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Settings');
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('moves focus into the dialog on open', () => {
    render(
      <Modal open onClose={() => {}} title="Settings">
        Body
      </Modal>,
    );
    expect(screen.getByRole('dialog')).toHaveFocus();
  });

  it('traps Tab inside the dialog', () => {
    render(
      <Modal open onClose={() => {}} title="Settings">
        <button>First action</button>
        <button>Second action</button>
      </Modal>,
    );
    const dialog = screen.getByRole('dialog');
    const second = screen.getByRole('button', { name: 'Second action' });
    second.focus();
    fireEvent.keyDown(dialog, { key: 'Tab' });
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus();
  });

  it('traps Shift+Tab inside the dialog', () => {
    render(
      <Modal open onClose={() => {}} title="Settings">
        <button>Only action</button>
      </Modal>,
    );
    const dialog = screen.getByRole('dialog');
    screen.getByRole('button', { name: 'Close dialog' }).focus();
    fireEvent.keyDown(dialog, { key: 'Tab', shiftKey: true });
    expect(screen.getByRole('button', { name: 'Only action' })).toHaveFocus();
  });

  it('makes background content inert while open', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open settings' }));
    const dialog = screen.getByRole('dialog');
    const inerted = Array.from(document.body.children).filter((element) =>
      element.hasAttribute('inert'),
    );
    expect(inerted.length).toBeGreaterThan(0);
    expect(dialog.parentElement?.hasAttribute('inert')).toBe(false);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      Array.from(document.body.children).filter((element) =>
        element.hasAttribute('inert'),
      ),
    ).toHaveLength(0);
  });

  it('returns focus to the trigger on close', () => {
    render(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Open settings' });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(trigger).toHaveFocus();
  });

  it('calls onClose on Escape', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Settings">
        Body
      </Modal>,
    );
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when the overlay is clicked', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Settings">
        Body
      </Modal>,
    );
    const overlay = screen.getByRole('dialog').parentElement;
    if (!overlay) {
      throw new Error('expected dialog overlay');
    }
    fireEvent.mouseDown(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close on Escape or overlay click when not dismissable', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Settings" dismissable={false}>
        Body
      </Modal>,
    );
    fireEvent.keyDown(document.body, { key: 'Escape' });
    const overlay = screen.getByRole('dialog').parentElement;
    if (!overlay) {
      throw new Error('expected dialog overlay');
    }
    fireEvent.mouseDown(overlay);
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes only the topmost nested modal on Escape', () => {
    render(<Nested />);
    expect(screen.getAllByRole('dialog')).toHaveLength(2);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
    expect(screen.getByText('Outer body')).toBeInTheDocument();
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      Array.from(document.body.children).filter((element) =>
        element.hasAttribute('inert'),
      ),
    ).toHaveLength(0);
  });
});
