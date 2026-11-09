import type { HTMLAttributes } from 'react';
import { cx } from '../cx.ts';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  orientation = 'horizontal',
  className,
  ...rest
}: DividerProps) {
  return (
    <hr
      className={cx(
        'border-line',
        orientation === 'horizontal'
          ? 'border-t'
          : 'w-px self-stretch border-l',
        className,
      )}
      {...rest}
    />
  );
}
