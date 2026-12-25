import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils';

type BadgeVariant = 'default' | 'brand' | 'outline';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default: 'bg-surface-secondary text-text-secondary border border-border-subtle',
  brand: 'bg-brand-50 text-brand-600 border border-brand-200',
  outline: 'bg-white text-text-primary border border-border-strong',
};

export function Badge({
  variant = 'default',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium tracking-wide',
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
