'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ease } from '@/lib/ease';

const DOT = (
  <span className="mx-6 inline-block h-1 w-1 shrink-0 rounded-full bg-accent/60 align-middle" />
);

export function Marquee({
  items,
  speed = 35,
  className = '',
  reverse = false,
}: {
  items: string[];
  speed?: number;
  className?: string;
  reverse?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: '-20px 0px' });
  const doubled = [...items, ...items];
  const duration = items.length * speed;

  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden border-y border-line/30 py-3.5 ${className}`}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8, ease }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center text-[10px] font-medium uppercase tracking-[0.22em] text-fg-subtle"
          >
            {item}
            {DOT}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
