import { motion } from 'framer-motion';
import {
  AnimatedCounter,
  MotionSection,
} from '@/components/animations';
import {
  BackgroundPattern,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  IconBox,
  OptimizedImage,
  SectionHeading,
} from '@/components/ui';
import {
  aboutStats,
  aboutStory,
  companyTimeline,
  coreValues,
  missionVision,
  strategicPillars,
} from '@/data';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';

export function AboutSection() {
  const MissionIcon = missionVision.mission.icon;
  const VisionIcon = missionVision.vision.icon;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-surface-primary py-24 sm:py-32"
    >
      <BackgroundPattern variant="dots" className="opacity-35" />

      <Container className="relative z-10 space-y-24 lg:space-y-32">
        {/* 1. Company Story + Facility Visual */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <MotionSection className="space-y-6 lg:col-span-6">
            <p className="text-eyebrow">{aboutStory.eyebrow}</p>
            <h2 id="about-heading" className="heading-section">
              {aboutStory.title}
            </h2>
            <div className="space-y-4">
              {aboutStory.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lead">
                  {paragraph}
                </p>
              ))}
            </div>
          </MotionSection>

          <MotionSection className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-secondary shadow-precision-lg">
              <OptimizedImage
                src={aboutStory.image.src}
                alt={aboutStory.image.alt}
                aspectRatio="video"
                parallax
                className="w-full"
              />
            </div>
          </MotionSection>
        </div>

        {/* 2. Key Statistics (Animated Counters) */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          {aboutStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUpVariants}>
              <Card variant="elevated" className="h-full">
                <CardHeader>
                  <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    {stat.label}
                  </p>
                  <p className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
                    <AnimatedCounter
                      value={stat.value}
                      decimals={stat.decimals ?? 0}
                      suffix={stat.suffix}
                      className="text-brand-500"
                    />
                  </p>
                </CardHeader>
                <CardContent>
                  <CardDescription>{stat.detail}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* 3. Mission & Vision */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          <motion.div variants={fadeUpVariants}>
            <Card variant="bordered" interactive className="h-full p-8">
              <CardHeader className="space-y-4">
                <IconBox icon={MissionIcon} variant="brand" size="lg" />
                <p className="text-eyebrow">{missionVision.mission.eyebrow}</p>
                <CardTitle className="text-2xl">{missionVision.mission.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {missionVision.mission.description}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeUpVariants}>
            <Card variant="bordered" interactive className="h-full p-8">
              <CardHeader className="space-y-4">
                <IconBox icon={VisionIcon} variant="neutral" size="lg" />
                <p className="text-eyebrow">{missionVision.vision.eyebrow}</p>
                <CardTitle className="text-2xl">{missionVision.vision.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {missionVision.vision.description}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* 4. Core Values */}
        <div className="space-y-12">
          <SectionHeading
            eyebrow="Core Values"
            title="Engineering Principles That Govern Every Micron"
            description="Our culture is built on measurable accountability, transparent metrology, and long-term industrial stewardship."
          />

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreValues.map((value) => (
              <motion.div key={value.title} variants={fadeUpVariants}>
                <Card variant="default" interactive className="h-full">
                  <CardHeader className="space-y-4">
                    <IconBox icon={value.icon} variant="brand" size="md" />
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{value.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 5. Manufacturing Excellence, Innovation & Sustainability + Lab Visual */}
        <div className="space-y-12">
          <SectionHeading
            eyebrow="Strategic Pillars"
            title="Manufacturing Excellence, Innovation & Sustainability"
            description="Synchronized robotics, digital-twin verification, and closed-loop metallurgy across every production campus."
          />

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {strategicPillars.map((pillar) => (
              <motion.div key={pillar.title} variants={fadeUpVariants}>
                <Card variant="elevated" interactive className="flex h-full flex-col justify-between">
                  <div>
                    <CardHeader className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <IconBox icon={pillar.icon} variant="brand" size="md" />
                        <Badge variant="brand" className="tabular-specs font-mono">
                          {pillar.metric}
                        </Badge>
                      </div>
                      <p className="text-eyebrow">{pillar.eyebrow}</p>
                      <CardTitle className="text-xl">{pillar.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{pillar.description}</CardDescription>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <MotionSection>
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-secondary shadow-precision-lg">
              <OptimizedImage
                src="/images/scenes/scene-4-advanced-facility.jpg"
                alt="Vectra Precision solar-powered multinational manufacturing campus and automated bays"
                aspectRatio="wide"
                parallax
                className="w-full"
              />
            </div>
          </MotionSection>
        </div>

        {/* 6. Animated Timeline */}
        <div className="space-y-12">
          <SectionHeading
            eyebrow="Evolution"
            title="A Quarter-Century of Industrial Milestones"
            description="Continuous investment in metrology, autonomous robotics, and clean manufacturing infrastructure."
            align="center"
          />

          <motion.ol
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative mx-auto max-w-3xl space-y-6 border-l border-border-strong pl-6 sm:space-y-8 sm:pl-8"
          >
            {companyTimeline.map((milestone) => (
              <motion.li
                key={milestone.year}
                variants={fadeUpVariants}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-brand-500 bg-surface-primary shadow-blue-glow sm:-left-[39px]"
                />
                <div className="rounded-xl border border-border-subtle bg-surface-secondary p-5 shadow-precision-sm transition-colors hover:border-brand-500/35 sm:p-6">
                  <span className="tabular-specs font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
                    {milestone.year}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-text-primary">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {milestone.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Container>
    </section>
  );
}
