'use client';

import { useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  motion,
  useScroll,
  useTransform,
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
}: {
  trait: string;
  index: number;
  totalTraits: number;
  scrollYProgress: MotionValue<number>;
}) {
  const n = totalTraits;
  const segStart = index / n;
  const segEnd = (index + 1) / n;
  const ov = 0.015; // very narrow transition → clean snap between traits

  // Keep all offsets strictly within [0, 1] for WAAPI compatibility
  const isFirst = index === 0;
  const isLast = index === n - 1;

  const opacityIn = isFirst
    ? ([0, segEnd - ov, segEnd] as number[])
    : ([segStart, segStart + ov, segEnd - ov, segEnd] as number[]);
  const opacityOut = isFirst
    ? [1, 1, isLast ? 1 : 0]
    : [0, 1, 1, isLast ? 1 : 0];

  const yIn = isFirst
    ? ([0, segEnd - ov, segEnd] as number[])
    : ([segStart, segStart + ov, segEnd - ov, segEnd] as number[]);
  const yOut = isFirst
    ? [0, 0, isLast ? 0 : -56]
    : [56, 0, 0, isLast ? 0 : -56];

  const opacity = useTransform(scrollYProgress, opacityIn, opacityOut);
  const y = useTransform(scrollYProgress, yIn, yOut);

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
}: {
  index: number;
  totalTraits: number;
  scrollYProgress: MotionValue<number>;
}) {
  const n = totalTraits;
  const segStart = index / n;
  const segEnd = (index + 1) / n;
  const ov = 0.02;

  const isFirst = index === 0;
  const isLast = index === n - 1;

  const keyIn = isFirst
    ? ([0, segEnd - ov, segEnd] as number[])
    : ([segStart, segStart + ov, segEnd - ov, segEnd] as number[]);

  const heightOut = isFirst
    ? [28, 28, isLast ? 28 : 6]
    : [6, 28, 28, isLast ? 28 : 6];

  const opOut = isFirst
    ? [1, 1, isLast ? 1 : 0.2]
    : [0.2, 1, 1, isLast ? 1 : 0.2];

  const height = useTransform(scrollYProgress, keyIn, heightOut);
  const dotOpacity = useTransform(scrollYProgress, keyIn, opOut);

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
