import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { ThreeCanvas } from '@/components/three';
import {
  BackgroundPattern,
  Badge,
  Button,
  Container,
  SectionHeading,
} from '@/components/ui';
import { manufacturingProcessSteps } from '@/data';
import { cn } from '@/utils';

const ProcessIllustrationScene = lazy(
  () => import('@/components/three/ProcessIllustrationScene')
);

export function ManufacturingProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSteps = manufacturingProcessSteps.length;
  const activeStep = manufacturingProcessSteps[activeIndex] ?? manufacturingProcessSteps[0];
  const progressPercent = (activeIndex / Math.max(totalSteps - 1, 1)) * 100;

  if (!activeStep) {
    return null;
  }

  const ActiveIcon = activeStep.icon;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-secondary py-24 sm:py-32"
    >
      <BackgroundPattern variant="dots" className="opacity-30" />

      <Container className="relative z-10 space-y-16">
        <SectionHeading
          id="process-heading"
          eyebrow="End-to-End Execution"
          title="Seven-Stage Autonomous Manufacturing Workflow"
          description="From raw metallurgical research to synchronized global delivery, every phase is digitally tracked and metrology-verified."
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Timeline with Animated Connecting Line */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[19px] top-6 w-px bg-border-strong"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-[19px] top-6 w-px origin-top bg-brand-500 shadow-blue-glow"
              initial={{ height: '0%' }}
              animate={{ height: `calc(${String(progressPercent)}% - 24px)` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            <ol className="space-y-4">
              {manufacturingProcessSteps.map((step, index) => {
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;
                const StepIcon = step.icon;

                return (
                  <li key={step.stepNumber} className="relative pl-12 sm:pl-14">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                      }}
                      aria-current={isActive ? 'step' : undefined}
                      className={cn(
                        'group flex w-full items-start justify-between gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-200 sm:gap-4 sm:p-4',
                        isActive
                          ? 'border-brand-500/60 bg-surface-elevated shadow-precision-md'
                          : 'border-border-subtle bg-surface-primary/70 hover:border-border-strong hover:bg-surface-elevated/60'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200',
                          isActive
                            ? 'border-brand-500 bg-brand-600 text-white shadow-blue-glow'
                            : isCompleted
                              ? 'border-brand-500/40 bg-brand-500/15 text-brand-400'
                              : 'border-border-strong bg-surface-primary text-text-muted group-hover:text-text-primary'
                        )}
                      >
                        <StepIcon className="h-4 w-4" strokeWidth={1.75} />
                      </span>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="tabular-specs font-mono text-xs font-semibold text-brand-500">
                            {step.stepNumber}
                          </span>
                          <span className="font-display text-base font-semibold text-text-primary">
                            {step.title}
                          </span>
                        </div>
                        <p className="text-xs text-text-secondary sm:text-sm">
                          {step.tagline}
                        </p>
                      </div>

                      <span className="tabular-specs shrink-0 rounded-md border border-border-subtle bg-surface-secondary px-2 py-0.5 font-mono text-[11px] text-text-muted">
                        {step.sla}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Sticky 3D Process Illustration & Active Stage Detail */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-primary shadow-precision-lg">
              <div className="relative h-[280px] w-full border-b border-border-subtle bg-surface-secondary sm:h-[320px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-radial-cobalt"
                />
                <ThreeCanvas
                  className="h-full w-full"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-sm text-text-muted">
                      Stage {activeStep.stepNumber}: {activeStep.title}
                    </div>
                  }
                >
                  <Suspense fallback={null}>
                    <ProcessIllustrationScene activeStep={activeIndex} />
                  </Suspense>
                </ThreeCanvas>

                <div className="glass-surface absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5">
                  <ActiveIcon className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  <span className="tabular-specs font-mono text-xs font-medium text-text-primary">
                    STAGE {activeStep.stepNumber} / 0{String(totalSteps)}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.stepNumber}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="brand" className="font-mono">
                        {activeStep.deliverable}
                      </Badge>
                      <span className="tabular-specs font-mono text-xs text-text-muted">
                        Target Window: {activeStep.sla}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-text-primary">
                        {activeStep.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                        {activeStep.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-5">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={activeIndex === 0}
                    onClick={() => {
                      setActiveIndex((prev) => Math.max(0, prev - 1));
                    }}
                    leftIcon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={activeIndex === totalSteps - 1}
                    onClick={() => {
                      setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1));
                    }}
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Next Stage
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ManufacturingProcessSection;
