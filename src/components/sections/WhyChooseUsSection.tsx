import { motion } from 'framer-motion';
import {
  BackgroundPattern,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  SectionHeading,
} from '@/components/ui';
import { whyChooseUsItems } from '@/data';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-secondary py-24 sm:py-32"
    >
      <BackgroundPattern variant="dots" className="opacity-30" />

      <Container className="relative z-10 space-y-16">
        <SectionHeading
          id="why-choose-us-heading"
          eyebrow="The Vectra Advantage"
          title="Why Global Engineering Leaders Choose Us"
          description="Built for Tier-1 OEMs that demand zero-defect repeatability, transparent metrology, and predictable global supply."
          align="center"
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyChooseUsItems.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div key={item.id} variants={fadeUpVariants} className="h-full">
                <Card
                  variant="elevated"
                  interactive
                  className="group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div>
                    <CardHeader className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <motion.div
                          aria-hidden="true"
                          whileHover={{ scale: 1.08, rotate: 4 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-500 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-blue-glow"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </motion.div>

                        <Badge variant="brand" className="tabular-specs font-mono text-[11px]">
                          {item.metric}
                        </Badge>
                      </div>

                      <CardTitle className="text-lg transition-colors duration-200 group-hover:text-brand-400">
                        {item.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}

export default WhyChooseUsSection;
