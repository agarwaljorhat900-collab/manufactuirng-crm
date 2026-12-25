import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils';

type ButtonVariant = 'primary' | 'cta' | 'secondary' | 'outline' | 'ghost' | 'glass';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'btn-shimmer bg-cta-500 text-white font-semibold shadow-precision-sm hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow active:translate-y-0',
  cta:
    'btn-shimmer bg-cta-500 text-white font-semibold shadow-precision-sm hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow active:translate-y-0',
  secondary:
    'border border-brand-500 bg-white text-brand-500 shadow-precision-sm hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-precision-md active:translate-y-0',
  outline:
    'border border-border-strong bg-white text-text-primary hover:border-brand-500 hover:text-brand-500',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-secondary hover:text-text-primary',
  glass:
    'glass-surface border border-border-subtle text-text-primary shadow-glass hover:-translate-y-0.5 hover:border-brand-500/50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs rounded-md',
  md: 'h-10 px-4 text-sm rounded-lg',
  lg: 'h-12 px-6 text-sm rounded-lg',
  xl: 'h-14 px-8 text-base rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  disabled,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
