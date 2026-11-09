import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../cx.ts';

export type IconButtonVariant = 'ghost' | 'secondary';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  ref?: Ref<HTMLButtonElement>;
  children: ReactNode;
}

const variants: Record<IconButtonVariant, string> = {
  ghost: 'text-secondary hover:bg-raised hover:text-primary',
  secondary:
    'border border-line-strong bg-raised text-primary hover:border-muted',
};

const sizes: Record<IconButtonSize, string> = {
  sm: 'p-1.5 [&_svg]:h-4 [&_svg]:w-4',
  md: 'p-2 [&_svg]:h-5 [&_svg]:w-5',
  lg: 'p-2.5 [&_svg]:h-6 [&_svg]:w-6',
};

export function IconButton({
  label,
  variant = 'ghost',
  size = 'md',
  type = 'button',
  className,
  ref,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx(
        'inline-flex items-center justify-center rounded-md motion-safe:transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
