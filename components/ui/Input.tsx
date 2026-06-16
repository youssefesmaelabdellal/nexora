import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-text-1 placeholder:text-text-3',
        'focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20',
        'transition-colors',
        className
      )}
      {...props}
    />
  )
);

Input.displayName = 'Input';
