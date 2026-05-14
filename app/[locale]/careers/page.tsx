'use client';

import { useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { getOpenCareers } from '@/content/careers';
import { siteConfig } from '@/lib/siteConfig';
import type { Locale } from '@/i18n/routing';
import { easeOut } from '@/lib/ease';

export default function CareersPage() {
  return <CareersContent />;
}

function TraitItem({
  trait,
  index,
  totalTraits,
  scrollYProgress,
  scrollDirRef,
}: {
  trait: string;
  index: number;
  totalTraits: number;
  scrollYProgress: MotionValue<number>;
  scrollDirRef: React.MutableRefObject<'down' | 'up'>;
}) {
  const n = totalTraits;
  const segStart = index / n;
  const segEnd = (index + 1) / n;
  const isFirst = index === 0;
  const isLast = index === n - 1;
  const OV = 0.015; // per-side transition window
  const SLIDE = 44;

  // Function-based transforms: each trait's own segment, no shared keyframes → no WAAPI conflict
  const smoothOpacity = useTransform(scrollYProgress, (p) => {
    if (isFirst && isLast) return 1;
    if (isFirst) {
      if (p <= segEnd - OV) return 1;
      if (p <= segEnd) return (segEnd - p) / OV;
      return 0;
    }
    if (isLast) {
      if (p < segStart) return 0;
      if (p < segStart + OV) return (p - segStart) / OV;
      return 1;
    }
    if (p < segStart) return 0;
    if (p < segStart + OV) return (p - segStart) / OV;
    if (p <= segEnd - OV) return 1;
    if (p <= segEnd) return (segEnd - p) / OV;
    return 0;
  });

  const smoothY = useTransform(scrollYProgress, (p) => {
    if (isFirst && isLast) return 0;
    if (isFirst) {
      if (p <= segEnd - OV) return 0;
      if (p <= segEnd) return -SLIDE * (1 - (segEnd - p) / OV);
      return -SLIDE;
    }
    if (isLast) {
      if (p < segStart) return SLIDE;
      if (p < segStart + OV) return SLIDE * (1 - (p - segStart) / OV);
      return 0;
    }
    if (p < segStart) return SLIDE;
    if (p < segStart + OV) return SLIDE * (1 - (p - segStart) / OV);
    if (p <= segEnd - OV) return 0;
    if (p <= segEnd) return -SLIDE * (1 - (segEnd - p) / OV);
    return -SLIDE;
  });

  // Actual rendered values — overridden when scrolling up (instant snap, no reverse animation)
  const opacity = useMotionValue(isFirst ? 1 : 0);
  const y = useMotionValue(0);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (scrollDirRef.current === 'down') {
      opacity.set(smoothOpacity.get());
      y.set(smoothY.get());
    } else {
      // Scroll up: instant snap to correct state, no y movement
      const active = isFirst
        ? p < segEnd
        : isLast
        ? p >= segStart
        : p >= segStart && p < segEnd;
      opacity.set(active ? 1 : 0);
      y.set(0);
    }
  });

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <span className="font-display text-[72px] sm:text-[96px] lg:text-[130px] font-bold leading-none text-accent/[0.08] select-none -ml-2">
        0{index + 1}
      </span>
      <p className="mt-2 font-display text-2xl sm:text-3xl md:text-[40px] font-semibold tracking-tightest text-fg max-w-3xl leading-snug">
        {trait}
      </p>
    </motion.div>
  );
}

function DotIndicator({
  index,
  totalTraits,
  scrollYProgress,
  scrollDirRef,
}: {
  index: number;
  totalTraits: number;
  scrollYProgress: MotionValue<number>;
  scrollDirRef: React.MutableRefObject<'down' | 'up'>;
}) {
  const n = totalTraits;
  const segStart = index / n;
  const segEnd = (index + 1) / n;
  const isFirst = index === 0;
  const isLast = index === n - 1;
  const OV = 0.02;

  const smoothHeight = useTransform(scrollYProgress, (p) => {
    const active = isFirst ? p < segEnd : isLast ? p >= segStart : p >= segStart && p < segEnd;
    if (!active) return 6;
    if (isFirst) {
      if (p <= segEnd - OV) return 28;
      return 28 - 22 * (1 - (segEnd - p) / OV);
    }
    if (p < segStart + OV) return 6 + 22 * ((p - segStart) / OV);
    if (isLast || p <= segEnd - OV) return 28;
    return 28 - 22 * (1 - (segEnd - p) / OV);
  });

  const smoothDotOpacity = useTransform(scrollYProgress, (p) => {
    const active = isFirst ? p < segEnd : isLast ? p >= segStart : p >= segStart && p < segEnd;
    return active ? 1 : 0.2;
  });

  const height = useMotionValue(isFirst ? 28 : 6);
  const dotOpacity = useMotionValue(isFirst ? 1 : 0.2);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (scrollDirRef.current === 'down') {
      height.set(smoothHeight.get());
      dotOpacity.set(smoothDotOpacity.get());
    } else {
      const active = isFirst ? p < segEnd : isLast ? p >= segStart : p >= segStart && p < segEnd;
      height.set(active ? 28 : 6);
      dotOpacity.set(active ? 1 : 0.2);
    }
  });

  return (
    <motion.div
      className="w-[3px] rounded-full bg-accent"
      style={{ height, opacity: dotOpacity }}
    />
  );
}

function IdealTraitsSection({
  traits,
  eyebrow,
}: {
  traits: string[];
  eyebrow: string;
}) {
  const n = traits.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track scroll direction so children can skip reverse animations
  const scrollDirRef = useRef<'down' | 'up'>('down');
  const prevProgressRef = useRef(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollDirRef.current = v >= prevProgressRef.current ? 'down' : 'up';
    prevProgressRef.current = v;
  });

  return (
    <div ref={containerRef} style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Centered content layer — pt-16 offsets fixed header so content visually centers in the visible area */}
        <div className="absolute inset-0 flex items-center pt-16">
          <Container className="relative">
            {/* Trait display area */}
            <div className="relative h-72 sm:h-64 overflow-hidden">
              {traits.map((trait, i) => (
                <TraitItem
                  key={i}
                  trait={trait}
                  index={i}
                  totalTraits={n}
                  scrollYProgress={scrollYProgress}
                  scrollDirRef={scrollDirRef}
                />
              ))}
            </div>
          </Container>
        </div>

        {/* Eyebrow — top-left */}
        <div className="absolute top-20 left-6 md:left-[max(40px,calc((100%-1280px)/2+40px))] flex items-center gap-3">
          <motion.span
            className="inline-block h-px bg-accent"
            initial={{ width: 0 }}
            whileInView={{ width: 32 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </span>
        </div>

        {/* Right-side progress dots */}
        <div className="absolute right-6 md:right-[max(40px,calc((100%-1280px)/2+40px))] top-1/2 -translate-y-1/2 flex flex-col gap-3">
          {traits.map((_, i) => (
            <DotIndicator
              key={i}
              index={i}
              totalTraits={n}
              scrollYProgress={scrollYProgress}
              scrollDirRef={scrollDirRef}
            />
          ))}
        </div>

        {/* Scroll hint — bottom-left */}
        <div className="absolute bottom-10 left-6 md:left-[max(40px,calc((100%-1280px)/2+40px))]">
          <motion.div
            className="flex flex-col items-start gap-2"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          >
            <span className="text-[10px] tracking-[0.22em] uppercase text-fg-subtle">scroll</span>
            <div className="w-px h-6 bg-fg-subtle/30 relative overflow-hidden">
              <motion.div
                className="absolute w-full bg-accent/50"
                style={{ height: '40%' }}
                animate={{ top: ['-40%', '140%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function CareersContent() {
  const t = useTranslations('careers');
  const locale = useLocale() as Locale;
  const openings = getOpenCareers();

  const traits = [
    t('idealTraits.1'),
    t('idealTraits.2'),
    t('idealTraits.3'),
    t('idealTraits.4'),
  ];

  return (
    <>
      {/* Page header */}
      <Container className="py-24 sm:py-32">
        <AnimateIn>
          <header className="max-w-3xl">
            <span className="eyebrow">{t('title')}</span>
            <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
              {t('lead')}
            </h1>
          </header>
        </AnimateIn>
      </Container>

      {/* 인재상 — scroll-pinned */}
      <IdealTraitsSection traits={traits} eyebrow={t('idealEyebrow')} />

      {/* Open positions + general apply */}
      <Container className="py-24 sm:py-32">
        <section>
          <AnimateIn>
            <div className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              {t('openPositions')}
            </div>
          </AnimateIn>

          {openings.length === 0 ? (
            <AnimateIn delay={0.1}>
              <p className="mt-6 text-fg-muted">{t('noOpenings')}</p>
            </AnimateIn>
          ) : (
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {openings.map((c, i) => (
                <motion.li
                  key={c.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-30px 0px' }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: easeOut }}
                  className="py-6"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tightest sm:text-2xl">
                        {c.title[locale]}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs text-fg-muted">
                        <span className="rounded-full border border-line px-2 py-0.5">{c.team[locale]}</span>
                        <span className="rounded-full border border-line px-2 py-0.5">{c.location[locale]}</span>
                        <span className="rounded-full border border-line px-2 py-0.5 uppercase tracking-wider">{c.employmentType}</span>
                      </div>
                      <p className="mt-3 max-w-2xl text-sm text-fg-muted">{c.description[locale]}</p>
                    </div>
                    <ButtonLink
                      href={c.applyUrl ?? `mailto:${siteConfig.email.careers}`}
                      external
                      variant="secondary"
                    >
                      {locale === 'ko' ? '지원하기' : 'Apply'} →
                    </ButtonLink>
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </section>

        <AnimateIn className="mt-16">
          <section className="rounded-2xl border border-line bg-bg-surface p-8">
            <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
              {t('generalApply')}
            </div>
            <p className="mt-4 max-w-2xl text-fg-muted">{t('generalApplyBody')}</p>
            <div className="mt-6">
              <ButtonLink href={`mailto:${siteConfig.email.careers}`} external variant="primary">
                {siteConfig.email.careers} →
              </ButtonLink>
            </div>
          </section>
        </AnimateIn>
      </Container>
    </>
  );
}
