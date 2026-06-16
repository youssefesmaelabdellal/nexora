'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'success';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-dim border border-transparent',
  ghost:
    'bg-transparent text-text-1 border border-white/20 hover:border-white/40 hover:bg-white/5',
  outline:
    'bg-transparent text-primary border border-primary/50 hover:bg-primary/10',
  success: 'bg-success text-white border border-transparent',
};

const sizes: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-body rounded-xl',
  lg: 'px-8 py-3.5 text-body-lg rounded-xl',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      animated = true,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none',
      variants[variant],
      sizes[size],
      className
    );

    if (animated) {
      const { onDrag, onDragStart, onDragEnd, ...motionProps } =
        props as HTMLMotionProps<'button'>;
      void onDrag;
      void onDragStart;
      void onDragEnd;

      return (
        <motion.button
          ref={ref}
          className={classes}
          disabled={disabled}
          whileHover={disabled ? undefined : { scale: 1.04 }}
          whileTap={disabled ? undefined : { scale: 0.97 }}
          {...motionProps}
        >
          {children}
        </motion.button>
      );
    }

    return (
      <button ref={ref} className={classes} disabled={disabled} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
