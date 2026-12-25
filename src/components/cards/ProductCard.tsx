import { ArrowRight, Check, Download, Factory, Gauge, Rotate3d } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, OptimizedImage } from '@/components/ui';
import { ROUTES } from '@/constants';
import { useDeviceCapability } from '@/hooks';
import type { ProductItem } from '@/types';
import { downloadProductBrochure } from '@/utils';

interface ProductCardProps {
  product: ProductItem;
  onInspect3D?: (product: ProductItem) => void;
}

export function ProductCard({ product, onInspect3D }: ProductCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const { isLowPower, prefersReducedMotion } = useDeviceCapability();
  const enableTilt = !isLowPower && !prefersReducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!enableTilt || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 3.5).toFixed(2);
    const rotateY = (x * 3.5).toFixed(2);
    cardRef.current.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -4px, 0)`;
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (enableTilt && cardRef.current) {
          cardRef.current.style.transform = '';
        }
      }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-precision-sm transition-[transform,box-shadow,border-color] duration-300 will-change-transform hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-precision-lg"
    >
      <div className="relative overflow-hidden border-b border-border-subtle">
        <OptimizedImage
          src={product.image.src}
          alt={product.image.alt}
          aspectRatio="video"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <Badge variant="brand" className="glass-surface font-mono text-[11px]">
            {product.sku}
          </Badge>
          {onInspect3D ? (
            <button
              type="button"
              onClick={() => {
                onInspect3D(product);
              }}
              aria-label={`Inspect ${product.name} in 3D`}
              className="glass-surface inline-flex items-center gap-1 rounded-full border border-border-subtle px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-500 shadow-precision-sm transition-colors hover:border-brand-500 hover:bg-brand-50"
            >
              <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D</span>
            </button>
          ) : (
            <Badge variant="default" className="glass-surface text-[11px]">
              {product.category}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="space-y-2.5">
          <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary transition-colors group-hover:text-brand-500">
            {product.name}
          </h3>
          <p className="text-base leading-relaxed text-text-secondary">
            {product.description}
          </p>
        </div>

        <div className="mt-5 space-y-2 border-t border-border-subtle pt-4">
          <p className="flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wider text-text-muted">
            <Gauge className="h-4 w-4 text-brand-500" aria-hidden="true" />
            Specifications
          </p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
            {product.specifications.map((spec) => (
              <div
                key={spec.label}
                className="rounded-lg border border-border-subtle bg-surface-secondary px-2.5 py-1.5"
              >
                <dt className="text-[13px] text-text-muted">{spec.label}</dt>
                <dd className="tabular-specs text-[13px] font-semibold text-text-primary">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-5 space-y-2 border-t border-border-subtle pt-4">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-text-muted">
            Applications
          </p>
          <ul className="space-y-1.5">
            {product.applications.map((application) => (
              <li
                key={application}
                className="flex items-start gap-2 text-sm text-text-secondary"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald"
                  aria-hidden="true"
                />
                <span>{application}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 space-y-2 border-t border-border-subtle pt-4">
          <p className="flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wider text-text-muted">
            <Factory className="h-4 w-4 text-brand-500" aria-hidden="true" />
            Industries
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-md border border-border-subtle bg-surface-secondary px-2.5 py-1 text-[13px] font-medium text-text-secondary"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-border-subtle pt-5 sm:flex-row">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              downloadProductBrochure(product);
            }}
            leftIcon={<Download className="h-3.5 w-3.5" aria-hidden="true" />}
            className="min-h-[40px] flex-1 sm:min-h-[36px]"
          >
            Download Brochure
          </Button>
          <Link
            to={`${ROUTES.CONTACT}?product=${encodeURIComponent(product.slug)}`}
            className="btn-shimmer inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-md bg-cta-500 px-3 text-xs font-semibold text-white shadow-precision-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow sm:min-h-[36px]"
          >
            <span>Request Quote</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
