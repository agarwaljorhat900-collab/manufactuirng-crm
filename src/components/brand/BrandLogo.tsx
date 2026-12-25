import { cn } from '@/utils';

interface BrandLogoProps {
  variant?: 'full' | 'mark' | 'wordmark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const markSizes: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
};

const titleSizes: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export function BrandLogo({
  variant = 'full',
  size = 'md',
  className,
}: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      {variant !== 'wordmark' && (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className={cn(markSizes[size], 'shrink-0')}
        >
          <rect width="40" height="40" rx="9" fill="#0F1B3D" />
          <path
            d="M20 6L32 13V27L20 34L8 27V13L20 6Z"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 12L27 16V24L20 28L13 24V16L20 12Z"
            stroke="#3B82F6"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.5" fill="#FFFFFF" />
        </svg>
      )}

      {variant !== 'mark' && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display font-bold uppercase tracking-[0.14em] text-navy-900',
              titleSizes[size]
            )}
          >
            VECTRA
          </span>
          <span className="mt-0.5 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-500">
            PRECISION
          </span>
        </span>
      )}
    </span>
  );
}
