'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { RevealText } from '@/components/ui/RevealText';
import { ease, easeOut } from '@/lib/ease';

export function AboutPreview() {
  const t = useTranslations('home.about');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, margin: '-80px 0px' });

  return (
    <section ref={ref} className="py-24 sm:py-32">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-16">
        {/* Left col */}
        <div className="md:col-span-5">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease }}
          >
            <motion.span
              className="inline-block h-px bg-accent"
              initial={{ width: 0 }}
              animate={inView ? { width: 40 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease }}
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              {t('eyebrow')}
            </span>
          </motion.div>

          {/* Decorative index number */}
          <motion.div
            className="mt-10 select-none font-display text-[100px] font-bold leading-none tracking-tightest text-line/20 sm:text-[130px]"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.25, ease }}
          >
            01
          </motion.div>
        </div>

        {/* Right col */}
        <div className="md:col-span-7">
          <h2 className="text-balance font-display text-3xl font-semibold leading-[1.08] tracking-tightest sm:text-4xl md:text-5xl">
            <RevealText text={t('title')} delay={0.2} />
          </h2>

          <div className="mt-6 overflow-hidden">
            <motion.p
              className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.45, ease: easeOut }}
            >
              {t('body')}
            </motion.p>
          </div>

          <motion.div
            className="my-8 h-px origin-left bg-line"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.55, ease }}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.65, ease }}
          >
            <ButtonLink href="/about" variant="ghost">
              {t('cta')} →
            </ButtonLink>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
