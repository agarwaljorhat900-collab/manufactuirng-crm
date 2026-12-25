import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { AnimatedCounter } from '@/components/animations';
import {
  BackgroundPattern,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Container,
  SectionHeading,
} from '@/components/ui';
import {
  caseStudiesList,
  clientLogos,
  clientTestimonials,
  proofStats,
} from '@/data';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';
import { cn } from '@/utils';

const CERTIFICATION_STANDARDS = [
  { code: 'AS9100D', scope: 'Aerospace & Defense QMS' },
  { code: 'ISO 9001:2015', scope: 'Precision Manufacturing QMS' },
  { code: 'IATF 16949', scope: 'Automotive & E-Mobility' },
  { code: 'ISO 14001', scope: 'Environmental Stewardship' },
] as const;

export function TestimonialsAndCasesSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = clientTestimonials.length;
  const activeTestimonial =
    clientTestimonials[activeSlide] ?? clientTestimonials[0];

  if (!activeTestimonial) {
    return null;
  }

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-secondary py-24 sm:py-32"
    >
      <BackgroundPattern variant="dots" className="opacity-25" />

      <Container className="relative z-10 space-y-24">
        {/* 0. Certifications & Quality Standards */}
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-eyebrow">Certifications &amp; Quality Standards</p>
            <h2 className="heading-section mt-2">
              Audited Global Compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATION_STANDARDS.map((cert) => (
              <div
                key={cert.code}
                className="flex items-center gap-3.5 rounded-xl border border-border-subtle bg-white px-5 py-4 shadow-precision-sm"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-accent-emerald"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-sm font-bold text-brand-500">
                    {cert.code}
                  </p>
                  <p className="text-xs text-text-secondary">{cert.scope}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 1. Client Logos Trust Strip */}
        <div className="space-y-8">
          <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
            Trusted by Global OEMs &amp; Tier-1 Engineering Leaders
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((logo) => (
              <div
                key={logo.id}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface-primary/70 px-4 py-5 text-center transition-colors duration-200 hover:border-brand-500/40"
              >
                <span className="font-display text-sm font-bold tracking-[0.14em] text-text-primary">
                  {logo.name}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  {logo.sector}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Animated Proof Counters */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {proofStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              className="rounded-2xl border border-border-subtle bg-surface-primary p-6 text-center shadow-precision-sm"
            >
              <p className="font-display text-3xl font-bold tracking-tight text-brand-500 sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals ?? 0}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-xs font-medium text-text-secondary sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* 3. Verified Client Testimonials Carousel */}
        <div className="space-y-10">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Verified Reviews"
            title="Executive Endorsements"
            description="Direct feedback from VPs of Manufacturing, Chief Operations Officers, and Powertrain Directors."
            align="center"
          />

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            className="mx-auto max-w-4xl"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface-primary p-6 shadow-precision-lg sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-5">
                <Badge variant="brand" className="font-mono text-[11px]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  Verified OEM Partner
                </Badge>

                <div
                  aria-label={`${String(activeTestimonial.rating)} out of 5 stars`}
                  className="flex items-center gap-1"
                >
                  {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-accent-amber text-accent-amber"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="py-8">
                <Quote
                  className="mb-4 h-8 w-8 text-brand-500/40"
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="space-y-6"
                  >
                    <p className="font-display text-lg leading-relaxed text-text-primary sm:text-2xl">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </p>
                    <footer className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-display text-base font-semibold text-text-primary">
                          {activeTestimonial.author}
                        </p>
                        <p className="text-sm text-text-secondary">
                          {activeTestimonial.role} &middot; {activeTestimonial.company}
                        </p>
                      </div>
                      <span className="font-mono text-xs uppercase tracking-wider text-brand-500">
                        Program: {activeTestimonial.program}
                      </span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-border-subtle pt-5">
                <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                  {clientTestimonials.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`View testimonial from ${item.author}`}
                      onClick={() => {
                        setActiveSlide(idx);
                      }}
                      className={cn(
                        'h-2.5 rounded-full transition-all duration-200',
                        idx === activeSlide
                          ? 'w-8 bg-brand-500'
                          : 'w-2.5 bg-border-strong hover:bg-text-muted'
                      )}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-surface-elevated text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Case Studies & Success Stories */}
        <div className="space-y-12">
          <SectionHeading
            eyebrow="Case Studies & Success Stories"
            title="Measurable Engineering Impact"
            description="Documented production outcomes across propulsion, electric powertrain, and clean-energy infrastructure."
          />

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-3"
          >
            {caseStudiesList.map((study) => (
              <motion.div key={study.id} variants={fadeUpVariants} className="h-full">
                <Card
                  variant="elevated"
                  interactive
                  className="flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div className="space-y-5">
                    <CardHeader className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="brand" className="font-mono text-[11px]">
                          {study.code}
                        </Badge>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          {study.sector}
                        </span>
                      </div>
                      <CardTitle className="text-xl">{study.title}</CardTitle>
                      <p className="font-mono text-xs text-text-muted">
                        Client: {study.client}
                      </p>
                    </CardHeader>

                    <CardContent className="mt-0 space-y-4 text-sm leading-relaxed">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                          Challenge
                        </p>
                        <p className="mt-1 text-text-secondary">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                          Engineering Solution
                        </p>
                        <p className="mt-1 text-text-secondary">{study.solution}</p>
                      </div>
                    </CardContent>
                  </div>

                  <div className="mt-6 rounded-xl border border-brand-500/20 bg-brand-500/5 p-4">
                    <p className="tabular-specs font-display text-2xl font-bold text-brand-500">
                      {study.outcomeMetric}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-text-secondary">
                      {study.outcomeLabel}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default TestimonialsAndCasesSection;
