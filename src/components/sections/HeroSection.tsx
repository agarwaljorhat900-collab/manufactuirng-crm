import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Crosshair,
  Globe,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ThreeCanvas } from '@/components/three';
import { BackgroundPattern, Badge, Container } from '@/components/ui';
import { ROUTES } from '@/constants';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';
import { HeroBackgroundVideo } from './HeroBackgroundVideo';

const PrecisionMachineryScene = lazy(
  () => import('@/components/three/PrecisionMachineryScene')
);

interface TrustBadgeItem {
  label: string;
  icon: LucideIcon;
}

const TRUST_BADGES: readonly TrustBadgeItem[] = [
  { label: 'ISO Certified', icon: ShieldCheck },
  { label: '25+ Years', icon: Award },
  { label: '500+ Projects', icon: Layers },
  { label: 'Global Export', icon: Globe },
  { label: 'Precision Engineering', icon: Crosshair },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Adaptive Full-Screen Manufacturing Video Background & Blueprint Grid */}
      <HeroBackgroundVideo videoMp4Src="/videos/manufacturing-hero.mp4" />
      <BackgroundPattern variant="grid" className="animate-blueprint-drift opacity-55" />
      <BackgroundPattern variant="radial" />

      {/* Subtle Animated Blueprint Vector Lines & Digital Data Nodes Behind Text */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M-60 540 C 240 440, 480 610, 820 420 C 1080 280, 1260 360, 1500 220"
          stroke="#00B8FF"
          strokeWidth="1.25"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M-60 380 C 280 260, 560 440, 920 260 C 1180 130, 1320 220, 1500 120"
          stroke="#0057FF"
          strokeWidth="1"
          strokeOpacity="0.45"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.6, delay: 0.2, ease: 'easeOut' }}
        />
        <motion.circle
          cx="260"
          cy="486"
          r="4"
          fill="#0057FF"
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [1, 1.35, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="820"
          cy="420"
          r="4.5"
          fill="#00B8FF"
          animate={{ opacity: [0.3, 0.9, 0.3], scale: [1, 1.35, 1] }}
          transition={{ duration: 4, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clarity & Speed Hook */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-7 lg:col-span-6"
          >
            <motion.div variants={fadeUpVariants}>
              <Badge
                variant="brand"
                className="max-w-full whitespace-normal text-left font-mono text-[10px] uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.16em]"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-accent-emerald"
                  aria-hidden="true"
                />
                <span>AS9100D &amp; ISO 9001:2015 Certified Manufacturing</span>
              </Badge>
            </motion.div>

            <motion.div variants={fadeUpVariants} className="space-y-4">
              <h1 id="hero-heading" className="heading-display max-w-2xl leading-[1.1]">
                Advanced Manufacturing for{' '}
                <span className="text-brand-500">Modern Industries</span>
              </h1>
              <p className="text-lead max-w-xl">
                Engineering Excellence. Delivering Manufacturing Solutions. We produce
                AS9100D &amp; ISO-certified 5-axis CNC components and industrial
                assemblies to{' '}
                <span className="tabular-specs font-semibold text-text-primary">
                  &plusmn;0.002 mm
                </span>{' '}
                tolerances with 24-hour engineering DFM turnaround.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                to={ROUTES.CONTACT}
                className="btn-shimmer inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cta-500 px-6 text-sm font-semibold text-white shadow-precision-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-600 hover:shadow-gold-glow"
              >
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.PRODUCTS}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-brand-500 bg-white px-6 text-sm font-semibold text-brand-500 shadow-precision-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-precision-md"
              >
                Explore Solutions
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="border-t border-border-subtle pt-6"
            >
              <ul
                aria-label="Company credentials"
                className="flex flex-wrap items-center gap-x-6 gap-y-3"
              >
                {TRUST_BADGES.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 text-xs font-medium text-text-secondary sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Right Column: Bright Clean 3D Smart Manufacturing Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-[340px] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface-secondary shadow-precision-lg sm:h-[430px] lg:h-[500px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-radial-cobalt"
              />

              <div className="glass-surface absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-border-subtle px-3.5 py-1.5 shadow-precision-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent-emerald" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-primary">
                  Smart Cell 04 // Interactive 3D
                </span>
              </div>

              <ThreeCanvas
                className="h-full w-full"
                fallback={
                  <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-text-muted">
                    5-Axis Robotic CNC Manufacturing Cell
                  </div>
                }
              >
                <Suspense fallback={null}>
                  <PrecisionMachineryScene />
                </Suspense>
              </ThreeCanvas>

              <div className="glass-surface absolute inset-x-3 bottom-3 grid grid-cols-3 divide-x divide-border-subtle rounded-2xl border border-border-subtle px-3 py-3 shadow-precision-md sm:inset-x-5 sm:bottom-5 sm:px-5">
                <div className="pr-2 sm:pr-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Tolerance
                  </p>
                  <p className="tabular-specs mt-0.5 font-mono text-xs font-bold text-text-primary sm:text-sm">
                    &plusmn;0.002 mm
                  </p>
                </div>
                <div className="px-2 sm:px-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Machining
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-bold text-brand-500 sm:text-sm">
                    5-Axis CNC
                  </p>
                </div>
                <div className="pl-2 sm:pl-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Quality Yield
                  </p>
                  <p className="tabular-specs mt-0.5 font-mono text-xs font-bold text-accent-emerald sm:text-sm">
                    99.98%
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
