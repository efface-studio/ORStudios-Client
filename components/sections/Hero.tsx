'use client';

import { useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Container } from '@/components/ui/Container';
import { ease, easeOut } from '@/lib/ease';

// Deterministic pseudo-random particles — no hydration mismatch
const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: ((i * 137.508) % 100).toFixed(2),
  y: ((i * 97.123) % 100).toFixed(2),
  size: ((i % 3) * 1.4 + 0.9).toFixed(1),
  opacity: (0.08 + (i % 6) * 0.065).toFixed(2),
  duration: 4 + (i % 7),
  delay: (i % 11) * 0.37,
  yRange: 12 + (i % 5) * 9,
}));

export function Hero() {
  const t = useTranslations('home.hero');
  const locale = useLocale();
  const titleLines = t('title').split('\n');
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], ['0%', '22%']);
  const contentOpacity = useTransform(scrollY, [0, 380], [1, 0]);
  const contentY = useTransform(scrollY, [0, 380], ['0%', '-8%']);

  const STATS =
    locale === 'ko'
      ? [
          { value: '2024', label: '설립' },
          { value: '3', label: '프로젝트' },
          { value: '1', label: '출시 타이틀' },
        ]
      : [
          { value: '2024', label: 'Founded' },
          { value: '3', label: 'Projects' },
          { value: '1', label: 'Released' },
        ];

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden">
      {/* ── Parallax background ── */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ y: bgY }}
      >
        <div className="absolute inset-0 bg-bg-base" />

        {/* Perspective grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'linear-gradient(rgba(229,255,61,0.45) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(229,255,61,0.45) 1px, transparent 1px)',
            ].join(','),
            backgroundSize: '80px 80px',
            maskImage:
              'radial-gradient(ellipse 90% 65% at 50% 115%, black 0%, transparent 100%)',
            opacity: 0.055,
          }}
        />

        {/* Orbs — will-change so GPU composites the layer before animation starts */}
        <motion.div
          className="absolute right-[6%] top-[4%] h-[700px] w-[700px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(229,255,61,0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.13, 1], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[1%] top-[30%] h-[520px] w-[520px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(122,184,255,0.11) 0%, transparent 70%)',
            filter: 'blur(70px)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.22, 1], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute bottom-[12%] right-[28%] h-[340px] w-[340px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(229,255,61,0.09) 0%, transparent 70%)',
            filter: 'blur(45px)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* Particles */}
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden
            className="absolute inline-block rounded-full bg-accent"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [-p.yRange / 2, p.yRange / 2, -p.yRange / 2],
              opacity: [
                parseFloat(p.opacity) * 0.2,
                parseFloat(p.opacity),
                parseFloat(p.opacity) * 0.2,
              ],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Scanlines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)',
          }}
        />
        <div className="absolute inset-0 bg-noise opacity-[0.22] mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-b from-transparent to-bg-base" />
      </motion.div>

      {/* ── Content ── */}
      <Container className="relative flex min-h-[96vh] flex-col justify-end pb-20 pt-40 sm:pt-48">
        <motion.div style={{ opacity: contentOpacity, y: contentY }}>
          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <motion.span
              className="inline-block h-px bg-accent"
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
              {t('eyebrow')}
            </span>
            <motion.span
              className="ml-0.5 inline-block h-3.5 w-[2px] bg-accent"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Title — clip/slide per line */}
          <h1 className="mt-6 max-w-5xl font-display font-semibold leading-[0.92] tracking-tightest">
            {titleLines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className="block text-5xl sm:text-7xl md:text-[102px]"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.28 + i * 0.15, ease: easeOut }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            className="mt-8 max-w-lg text-base leading-relaxed text-fg-muted sm:text-[17px]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.68, ease }}
          >
            {t('subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.82, ease }}
          >
            <MagneticButton strength={0.35}>
              <ButtonLink href="/games" size="lg">
                {t('ctaPrimary')}
              </ButtonLink>
            </MagneticButton>
            <MagneticButton strength={0.35}>
              <ButtonLink href="/about" size="lg" variant="secondary">
                {t('ctaSecondary')}
              </ButtonLink>
            </MagneticButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-16 flex flex-wrap gap-10 border-t border-line/30 pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1, ease }}
          >
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.1 + i * 0.1, ease }}
              >
                <div className="font-display text-3xl font-semibold tracking-tighter text-accent sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 right-10 hidden flex-col items-center gap-3 sm:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8, ease }}
        >
          <span
            className="text-[10px] uppercase tracking-[0.25em] text-fg-subtle"
            style={{ writingMode: 'vertical-rl' }}
          >
            Scroll
          </span>
          <div className="h-10 w-px overflow-hidden rounded-full bg-line">
            <motion.div
              className="h-full w-full bg-accent"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
