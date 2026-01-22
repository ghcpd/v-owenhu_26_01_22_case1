import * as React from 'react';
import { cn } from '../../lib/utils';

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'min-h-[120px] w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-gray-100 transition placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-vault-neon/60',
      className,
    )}
    {...props}
  />
));

Textarea.displayName = 'Textarea';
