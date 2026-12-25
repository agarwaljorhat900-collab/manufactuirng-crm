import { useEffect, useRef, useState } from 'react';
import { useDeviceCapability } from '@/hooks';

const POSTER_IMAGE = '/images/scenes/scene-1-automated-factory.jpg';

interface HeroBackgroundVideoProps {
  videoMp4Src?: string;
  posterSrc?: string;
}

export function HeroBackgroundVideo({
  videoMp4Src = '/videos/manufacturing-hero.mp4',
  posterSrc = POSTER_IMAGE,
}: HeroBackgroundVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const { isMobile, isLowPower, prefersReducedMotion } = useDeviceCapability();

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

  // Desktop & capable mobile/tablet play the compact 532 KB MP4; low-power mobile falls back to poster
  const shouldUseVideo =
    !(isMobile && isLowPower) && !prefersReducedMotion && !videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldUseVideo) {
      return;
    }

    if (isVisible) {
      void video.play().catch(() => {
        // Ignore browser autoplay policy rejections cleanly without console noise
      });
    } else {
      video.pause();
    }
  }, [isVisible, shouldUseVideo]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white"
    >
      {/* Poster Image Always Present Underneath for Zero CLS */}
      <img
        src={posterSrc}
        alt=""
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover opacity-30"
      />

      {shouldUseVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload={isMobile ? 'metadata' : 'auto'}
          poster={posterSrc}
          onCanPlay={() => {
            setIsVideoReady(true);
          }}
          onError={() => {
            setVideoFailed(true);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isVideoReady ? 'opacity-45 sm:opacity-50' : 'opacity-0'
          }`}
        >
          <source src={videoMp4Src} type="video/mp4" />
        </video>
      )}

      {/* Bright White Readability Overlay Veil */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
