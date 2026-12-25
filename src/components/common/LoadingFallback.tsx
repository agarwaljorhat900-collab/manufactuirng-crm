import { Loader2 } from 'lucide-react';
import { cn } from '@/utils';

interface LoadingFallbackProps {
  label?: string;
  className?: string;
}

export function LoadingFallback({
  label = 'Loading...',
  className,
}: LoadingFallbackProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-[40vh] w-full flex-col items-center justify-center gap-3 text-text-secondary',
        className
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin text-brand-500" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
