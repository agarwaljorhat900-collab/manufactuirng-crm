import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, type ImgHTMLAttributes } from 'react';
import { useDeviceCapability } from '@/hooks';
import { cn } from '@/utils';

interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt'> {
  alt: string;
  priority?: boolean;
  parallax?: boolean;
  aspectRatio?: 'square' | 'video' | 'wide' | 'auto';
}

const aspectClasses: Record<NonNullable<OptimizedImageProps['aspectRatio']>, string> = {
  square: 'aspect-square',
  video: 'aspect-video',
  wide: 'aspect-[21/9]',
  auto: '',
};

export function OptimizedImage({
  src,
  alt,
  priority = false,
  parallax = false,
  aspectRatio = 'auto',
  className,
  onLoad,
  onError,
  ...props
}: OptimizedImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { isLowPower, prefersReducedMotion } = useDeviceCapability();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const enableParallax = parallax && !isLowPower && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden bg-surface-secondary',
        aspectClasses[aspectRatio],
        className
      )}
    >
      {!hasError ? (
        <motion.div
          style={enableParallax ? { y: parallaxY, scale: 1.06 } : undefined}
          className="h-full w-full will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={(event) => {
              setIsLoaded(true);
              onLoad?.(event);
            }}
            onError={(event) => {
              setHasError(true);
              onError?.(event);
            }}
            className={cn(
              'h-full w-full object-cover transition-opacity duration-300',
              isLoaded ? 'opacity-100' : 'opacity-0'
            )}
            {...props}
          />
        </motion.div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-surface-elevated text-xs text-text-muted"
        >
          {alt}
        </div>
      )}
    </div>
  );
}
