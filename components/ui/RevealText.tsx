'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { easeOut } from '@/lib/ease';

export function RevealText({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: '-50px 0px' });

  return (
    <span ref={ref} className={`block ${className}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ marginRight: '0.28em' }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={inView ? { y: '0%' } : { y: '115%' }}
            transition={inView ? { duration: 0.82, delay: delay + i * stagger, ease: easeOut } : { duration: 0 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
