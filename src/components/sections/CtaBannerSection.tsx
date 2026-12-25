import { ArrowRight, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MotionSection } from '@/components/animations';
import { BackgroundPattern, Container } from '@/components/ui';
import { ROUTES } from '@/constants';
import { contactInfo } from '@/data';

export function CtaBannerSection() {
  return (
    <section
      aria-labelledby="cta-banner-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-brand-500 py-16 text-white sm:py-20"
    >
      <BackgroundPattern variant="grid" className="opacity-15" />

      <Container className="relative z-10">
        <MotionSection className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">
              24-Hour DFM &amp; Pricing Response
            </p>
            <h2
              id="cta-banner-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Ready to discuss your manufacturing requirements?
            </h2>
            <p className="text-base leading-relaxed text-brand-100">
              Partner with an AS9100D &amp; ISO 9001:2015 certified team for
              micron-level CNC production, transparent metrology, and reliable
              global delivery.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              to={ROUTES.CONTACT}
              className="btn-shimmer inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cta-500 px-6 text-sm font-semibold text-white shadow-precision-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${contactInfo.phone}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call Engineering</span>
            </a>
          </div>
        </MotionSection>
      </Container>
    </section>
  );
}

export default CtaBannerSection;
