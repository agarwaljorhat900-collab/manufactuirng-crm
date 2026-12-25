import { motion } from 'framer-motion';
import {
  BackgroundPattern,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  IconBox,
  SectionHeading,
} from '@/components/ui';
import { industriesList } from '@/data';
import { fadeUpVariants, staggerContainerVariants } from '@/lib';

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-primary py-24 sm:py-32"
    >
      <BackgroundPattern variant="grid" className="opacity-25" />

      <Container className="relative z-10 space-y-16">
        <SectionHeading
          id="industries-heading"
          eyebrow="Global Sectors"
          title="Engineered for High-Consequence Industries"
          description="Delivering certified, application-specific precision components across twelve critical global manufacturing verticals."
          align="center"
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {industriesList.map((industry) => (
            <motion.div key={industry.id} variants={fadeUpVariants} className="h-full">
              <Card
                variant="default"
                interactive
                className="group flex h-full flex-col justify-between p-7"
              >
                <div>
                  <CardHeader className="space-y-4">
                    <IconBox
                      icon={industry.icon}
                      variant="brand"
                      size="md"
                      className="transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-blue-glow"
                    />
                    <CardTitle className="transition-colors duration-200 group-hover:text-brand-400">
                      {industry.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{industry.description}</CardDescription>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

export default IndustriesSection;
