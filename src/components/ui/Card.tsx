import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { useDeviceCapability } from '@/hooks';
import { cn } from '@/utils';

type CardVariant = 'default' | 'elevated' | 'bordered' | 'glass';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
  children: ReactNode;
}

const cardVariants: Record<CardVariant, string> = {
  default: 'border border-border-subtle bg-white shadow-precision-sm',
  elevated: 'border border-border-subtle bg-white shadow-precision-md',
  bordered: 'border border-border-strong bg-white shadow-precision-sm',
  glass: 'glass-surface border border-border-subtle shadow-glass',
};

export function Card({
  variant = 'default',
  interactive = false,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isLowPower, prefersReducedMotion } = useDeviceCapability();
  const enableTilt = interactive && !isLowPower && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (enableTilt && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 4).toFixed(2);
      const rotateY = (x * 4).toFixed(2);
      cardRef.current.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -4px, 0)`;
    }
    onMouseMove?.(event);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    if (enableTilt && cardRef.current) {
      cardRef.current.style.transform = '';
    }
    onMouseLeave?.(event);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'rounded-2xl p-6 transition-[transform,box-shadow,border-color] duration-200 will-change-transform',
        cardVariants[variant],
        interactive && 'hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-precision-lg',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-1.5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-lg font-semibold tracking-tight text-text-primary', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-base leading-relaxed text-text-secondary', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mt-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-6 flex items-center justify-between border-t border-border-subtle pt-4', className)}
      {...props}
    >
      {children}
    </div>
  );
}
