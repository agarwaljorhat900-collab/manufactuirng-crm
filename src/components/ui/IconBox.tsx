import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils';

type IconBoxVariant = 'brand' | 'neutral' | 'glass';
type IconBoxSize = 'sm' | 'md' | 'lg';

interface IconBoxProps {
  icon: LucideIcon;
  variant?: IconBoxVariant;
  size?: IconBoxSize;
  className?: string;
}

const variantClasses: Record<IconBoxVariant, string> = {
  brand: 'border border-brand-500/25 bg-brand-500/10 text-brand-500',
  neutral: 'border border-border-subtle bg-surface-elevated text-text-primary',
  glass: 'glass-surface border border-white/15 text-brand-400',
};

const sizeClasses: Record<IconBoxSize, string> = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-11 w-11 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

const iconSizes: Record<IconBoxSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function IconBox({
  icon: Icon,
  variant = 'brand',
  size = 'md',
  className,
}: IconBoxProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      <Icon className={iconSizes[size]} strokeWidth={1.75} />
    </div>
  );
}
