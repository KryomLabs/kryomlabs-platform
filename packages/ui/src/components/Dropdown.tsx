import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cx } from '../cx.ts';

export interface DropdownItem {
  value: string;
  label: ReactNode;
  icon?: LucideIcon;
  disabled?: boolean;
  destructive?: boolean;
  onSelect?: (value: string) => void;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  label: string;
  align?: 'start' | 'end';
  onSelect?: (value: string) => void;
}

export function Dropdown({
  trigger,
  items,
  label,
  align = 'start',
  onSelect,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const openReason = useRef<'keyboard' | 'pointer'>('pointer');

  useEffect(() => {
    if (!open) {
      return;
    }
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (open && openReason.current === 'keyboard') {
      containerRef.current
        ?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])')
        ?.focus();
    }
  }, [open]);

  function close(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  }

  function choose(item: DropdownItem) {
    if (item.disabled) {
      return;
    }
    item.onSelect?.(item.value);
    onSelect?.(item.value);
    close(true);
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([disabled])',
      ),
    );
    const index = options.indexOf(document.activeElement as HTMLElement);
    let next: number;
    if (event.key === 'ArrowDown') {
      next = index < options.length - 1 ? index + 1 : 0;
    } else if (event.key === 'ArrowUp') {
      next = index > 0 ? index - 1 : options.length - 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = options.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    options[next]?.focus();
  }

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        onClick={() => {
          openReason.current = 'pointer';
          setOpen((current) => !current);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            openReason.current = 'keyboard';
            setOpen(true);
          }
          if (event.key === 'Escape' && open) {
            close(false);
          }
        }}
      >
        {trigger}
      </button>
      {open ? (
        <div
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          className={cx(
            'absolute top-full z-50 mt-2 min-w-48 rounded-md border border-line bg-surface p-1',
            align === 'end' ? 'right-0' : 'left-0',
          )}
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.value}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => choose(item)}
                className={cx(
                  'flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                  item.destructive
                    ? 'text-danger-text hover:bg-danger-subtle'
                    : 'text-primary hover:bg-raised',
                )}
              >
                {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : null}
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
