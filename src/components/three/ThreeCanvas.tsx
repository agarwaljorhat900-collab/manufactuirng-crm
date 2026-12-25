import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/common';
import { envConfig, threeConfig } from '@/config';
import { useDeviceCapability } from '@/hooks';
import { cn } from '@/utils';

interface ThreeCanvasProps {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
}

export function ThreeCanvas({
  children,
  className,
  fallback = null,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const { dpr, isLowPower, prefersReducedMotion } = useDeviceCapability();

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  if (!envConfig.enable3DScene) {
    return <>{fallback}</>;
  }

  const frameloop = prefersReducedMotion || !isVisible ? 'demand' : 'always';

  return (
    <ErrorBoundary fallback={fallback}>
      <div ref={containerRef} className={cn('relative h-full w-full', className)}>
        <Canvas
          shadows={!isLowPower}
          dpr={dpr}
          frameloop={frameloop}
          camera={threeConfig.camera}
          gl={{
            ...threeConfig.gl,
            antialias: !isLowPower,
          }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} />
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
