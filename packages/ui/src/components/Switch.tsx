import { useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';

export interface SwitchProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'role' | 'aria-checked'
> {
  label?: ReactNode;
  hint?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function Switch({
  label,
  hint,
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  className,
  id,
  ...rest
}: SwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;

  function toggle() {
    if (disabled) {
      return;
    }
    const next = !on;
    if (checked === undefined) {
      setInternal(next);
    }
    onChange?.(next);
  }

  return (
    <div className={cx('flex items-start gap-3', className)}>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={on}
        disabled={disabled}
        onClick={toggle}
        className={cx(
          'relative h-6 w-11 shrink-0 rounded-full border motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50',
          on ? 'border-accent bg-accent' : 'border-line-strong bg-raised',
        )}
        {...rest}
      >
        <span
          aria-hidden="true"
          className={cx(
            'absolute top-1/2 left-0.5 h-5 w-5 -translate-y-1/2 rounded-full motion-safe:transition-transform',
            on ? 'translate-x-5 bg-accent-ink' : 'bg-muted',
          )}
        />
      </button>
      {label ? (
        <span>
          <span className="block text-sm font-medium text-primary">
            {label}
          </span>
          {hint ? (
            <span className="mt-0.5 block text-xs text-muted">{hint}</span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
