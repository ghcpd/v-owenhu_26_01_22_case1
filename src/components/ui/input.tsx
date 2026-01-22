import * as React from 'react';
import { cn } from '../../lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'h-10 w-full rounded-lg bg-white/5 px-3 text-sm text-gray-100 transition placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-vault-neon/60',
      className,
    )}
    {...props}
  />
));

Input.displayName = 'Input';
