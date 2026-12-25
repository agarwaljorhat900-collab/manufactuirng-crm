import { cn } from '@/utils';

type PatternVariant = 'grid' | 'dots' | 'radial';

interface BackgroundPatternProps {
  variant?: PatternVariant;
  className?: string;
}

const patternClasses: Record<PatternVariant, string> = {
  grid: 'bg-precision-grid',
  dots: 'bg-precision-dots',
  radial: 'bg-radial-cobalt',
};

export function BackgroundPattern({
  variant = 'grid',
  className,
}: BackgroundPatternProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        patternClasses[variant],
        className
      )}
    />
  );
}
