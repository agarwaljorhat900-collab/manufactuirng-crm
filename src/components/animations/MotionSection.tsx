import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUpVariants } from '@/lib';
import { cn } from '@/utils';

interface MotionSectionProps extends HTMLMotionProps<'section'> {
  children: ReactNode;
}

export function MotionSection({
  children,
  className,
  variants = fadeUpVariants,
  initial = 'hidden',
  whileInView = 'visible',
  viewport = { once: true, amount: 0.2 },
  ...props
}: MotionSectionProps) {
  return (
    <motion.section
      variants={variants}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.section>
  );
}
