import type { InputHTMLAttributes, ReactNode } from 'react';
import { Check } from 'lucide-react';
import { cx } from '../cx.ts';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  label: ReactNode;
  hint?: ReactNode;
}

export function Checkbox({
  label,
  hint,
  className,
  disabled,
  ...rest
}: CheckboxProps) {
  return (
    <label
      className={cx(
        'flex cursor-pointer items-start gap-3',
        disabled ? 'cursor-not-allowed opacity-50' : undefined,
        className,
      )}
    >
      <input
        type="checkbox"
        disabled={disabled}
        className="peer sr-only"
        {...rest}
      />
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-line-strong bg-app text-accent-ink transition-colors peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100"
      >
        <Check strokeWidth={3} />
      </span>
      <span>
        <span className="block text-sm font-medium text-primary">{label}</span>
        {hint ? (
          <span className="mt-0.5 block text-xs text-muted">{hint}</span>
        ) : null}
      </span>
    </label>
  );
}
