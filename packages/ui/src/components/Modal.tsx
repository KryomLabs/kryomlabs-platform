import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cx } from '../cx.ts';
import { IconButton } from './IconButton.tsx';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  size?: ModalSize;
  dismissable?: boolean;
  children: ReactNode;
}

const sizes: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const openStack: Array<string> = [];

const inertCounts = new Map<HTMLElement, number>();
const inertInitial = new Map<HTMLElement, string | null>();

function setBackgroundInert(except: HTMLElement): () => void {
  const targets = Array.from(document.body.children).filter(
    (element): element is HTMLElement =>
      element instanceof HTMLElement && element !== except,
  );
  targets.forEach((element) => {
    if (!inertCounts.has(element)) {
      inertInitial.set(element, element.getAttribute('inert'));
    }
    inertCounts.set(element, (inertCounts.get(element) ?? 0) + 1);
    element.setAttribute('inert', '');
  });
  let released = false;
  return () => {
    if (released) {
      return;
    }
    released = true;
    targets.forEach((element) => {
      const remaining = (inertCounts.get(element) ?? 1) - 1;
      if (remaining <= 0) {
        inertCounts.delete(element);
        const initial = inertInitial.get(element);
        inertInitial.delete(element);
        if (initial === null || initial === undefined) {
          element.removeAttribute('inert');
        } else {
          element.setAttribute('inert', initial);
        }
      } else {
        inertCounts.set(element, remaining);
      }
    });
  };
}

export function Modal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  dismissable = true,
  children,
}: ModalProps) {
  const titleId = useId();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    openStack.push(titleId);
    previousFocus.current = document.activeElement;
    const overlay = overlayRef.current;
    const restoreInert = overlay ? setBackgroundInert(overlay) : () => {};
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    function onKeyDown(event: globalThis.KeyboardEvent) {
      const topmost = openStack[openStack.length - 1] === titleId;
      if (event.key === 'Escape' && dismissable && topmost) {
        onClose();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      const index = openStack.indexOf(titleId);
      if (index >= 0) {
        openStack.splice(index, 1);
      }
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKeyDown);
      restoreInert();
      if (previousFocus.current instanceof HTMLElement) {
        previousFocus.current.focus();
      }
    };
  }, [open, onClose, dismissable, titleId]);

  function onPanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab') {
      return;
    }
    const panel = panelRef.current;
    if (!panel) {
      return;
    }
    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) {
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (!open) {
    return null;
  }

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => {
        if (dismissable && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onPanelKeyDown}
        className={cx(
          'w-full rounded-lg border border-line bg-surface p-6',
          sizes[size],
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold text-primary">
            {title}
          </h2>
          <IconButton
            label="Close dialog"
            onClick={onClose}
            className="-mt-1 -mr-1"
          >
            <X aria-hidden="true" />
          </IconButton>
        </div>
        {description ? (
          <p className="mt-1 text-sm text-secondary">{description}</p>
        ) : null}
        <div className="mt-4">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
