import { createContext, useCallback, useContext, useId, useState } from 'react';
import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
} from 'react';
import { cx } from '../cx.ts';

interface TabsContextValue {
  active: string;
  select: (value: string) => void;
  prefix: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(`${component} must be used inside <Tabs>`);
  }
  return context;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  className,
  children,
  ...rest
}: TabsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const prefix = useId();
  const active = value ?? internal;

  const select = useCallback(
    (next: string) => {
      if (value === undefined) {
        setInternal(next);
      }
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  return (
    <TabsContext.Provider value={{ active, select, prefix }}>
      <div className={className} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  children: ReactNode;
}

export function TabsList({
  label,
  className,
  children,
  ...rest
}: TabsListProps) {
  const { active, select } = useTabsContext('TabsList');

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        '[role="tab"]:not([aria-disabled="true"])',
      ),
    );
    const index = tabs.findIndex((tab) => tab.id.endsWith(active));
    let next: number;
    if (event.key === 'ArrowRight') {
      next = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      next = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = tabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const target = tabs[next];
    target?.focus();
    const value = target?.dataset.value;
    if (value) {
      select(value);
    }
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cx('flex gap-1 border-b border-line', className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  children: ReactNode;
}

export function Tab({
  value,
  disabled,
  className,
  children,
  ...rest
}: TabProps) {
  const { active, select, prefix } = useTabsContext('Tab');
  const selected = active === value;

  return (
    <button
      type="button"
      role="tab"
      id={`${prefix}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${prefix}-panel-${value}`}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : selected ? 0 : -1}
      data-value={value}
      onClick={() => {
        if (!disabled) {
          select(value);
        }
      }}
      className={cx(
        '-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors',
        selected
          ? 'border-accent text-primary'
          : 'border-transparent text-muted hover:text-secondary',
        disabled ? 'cursor-not-allowed opacity-50' : undefined,
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  children: ReactNode;
}

export function TabPanel({
  value,
  className,
  children,
  ...rest
}: TabPanelProps) {
  const { active, prefix } = useTabsContext('TabPanel');
  if (active !== value) {
    return null;
  }
  return (
    <div
      role="tabpanel"
      id={`${prefix}-panel-${value}`}
      aria-labelledby={`${prefix}-tab-${value}`}
      tabIndex={0}
      className={cx('pt-4', className)}
      {...rest}
    >
      {children}
    </div>
  );
}
