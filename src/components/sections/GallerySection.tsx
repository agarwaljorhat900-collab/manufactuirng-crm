import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BackgroundPattern,
  Badge,
  Container,
  OptimizedImage,
  SectionHeading,
} from '@/components/ui';
import {
  factoryGalleryItems,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from '@/data';
import { cn } from '@/utils';

const aspectClasses: Record<GalleryItem['aspect'], string> = {
  portrait: 'aspect-[9/11]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
};

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return factoryGalleryItems;
    }
    return factoryGalleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) {
        return null;
      }
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) {
        return null;
      }
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-primary py-24 sm:py-32"
    >
      <BackgroundPattern variant="grid" className="opacity-25" />

      <Container className="relative z-10 space-y-12">
        <div className="flex flex-col justify-between gap-6">
          <div className="max-w-2xl">
            <SectionHeading
              id="gallery-heading"
              eyebrow="Production Campuses"
              title="Inside Our Autonomous Facilities"
              description="Explore our climate-controlled CNC bays, robotic pallet pools, Zeiss CMM metrology suites, and cleanroom packaging zones."
            />
          </div>

          <div
            role="group"
            aria-label="Filter gallery by facility zone"
            className="flex flex-wrap gap-2 lg:flex-nowrap"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    'min-h-[40px] whitespace-nowrap rounded-lg border px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-all duration-200',
                    isSelected
                      ? 'border-navy-900 bg-navy-900 text-white shadow-precision-sm'
                      : 'border-border-subtle bg-white text-text-secondary hover:border-brand-500/40 hover:text-text-primary'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Layout */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          {filteredItems.map((item, index) => (
            <figure
              key={item.id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-precision-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-precision-lg"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(index);
                }}
                aria-label={`Inspect ${item.title} in lightbox`}
                className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              >
                <div className="overflow-hidden">
                  <OptimizedImage
                    src={item.image.src}
                    alt={item.image.alt}
                    className={cn(
                      'w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]',
                      aspectClasses[item.aspect]
                    )}
                  />
                </div>

                <div className="pointer-events-none absolute right-3 top-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white/95 text-text-primary shadow-precision-sm">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <figcaption className="border-t border-border-subtle bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-brand-500">
                    {item.category}
                  </p>
                  <Badge variant="default" className="text-[13px]">
                    {item.facilityCode}
                  </Badge>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-text-secondary">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </Container>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border-strong bg-surface-primary shadow-precision-lg"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <Badge variant="brand" className="font-mono text-[11px]">
                    {activeItem.facilityCode}
                  </Badge>
                  <span className="font-display text-sm font-semibold text-text-primary sm:text-base">
                    {activeItem.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-surface-secondary">
                <OptimizedImage
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  priority
                  className="max-h-[65vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="glass-surface absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-text-primary transition-colors hover:border-brand-400"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="glass-surface absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-text-primary transition-colors hover:border-brand-400"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-border-subtle px-4 py-4 sm:flex-row sm:items-center sm:px-6">
                <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {activeItem.caption}
                </p>
                <span className="tabular-specs shrink-0 font-mono text-xs text-text-muted">
                  {String(lightboxIndex + 1)} / {String(filteredItems.length)}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GallerySection;
