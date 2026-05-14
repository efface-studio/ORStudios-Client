'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { ease } from '@/lib/ease';
import { RevealText } from './RevealText';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: '-50px 0px' });

  return (
    <div ref={ref} className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      {eyebrow ? (
        <motion.span
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-accent"
          initial={{ opacity: 0, x: align === 'center' ? 0 : -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          <motion.span
            className="inline-block h-px w-8 origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease }}
          />
          {eyebrow}
        </motion.span>
      ) : null}

      <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.08] tracking-tightest sm:text-4xl md:text-5xl">
        {typeof title === 'string' ? (
          <RevealText text={title} delay={0.15} />
        ) : (
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease }}
          >
            {title}
          </motion.span>
        )}
      </h2>
    </div>
  );
}
