'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { Container } from '@/components/ui/Container';
import { AnimateIn } from '@/components/ui/AnimateIn';

export function CtaContact() {
  const t = useTranslations('home.cta');

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <AnimateIn y={24}>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg-surface px-8 py-16 sm:px-16 sm:py-24">
            {/* Animated glow */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 80% 20%, rgba(229,255,61,0.18), transparent 55%)',
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Rotating rings */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-accent/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-accent/6"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-tightest sm:text-4xl md:text-5xl">
                {t('title')}
              </h2>
              <p className="mt-5 text-fg-muted sm:text-lg">{t('body')}</p>
              <div className="mt-8">
                <MagneticButton strength={0.25}>
                  <ButtonLink href="/contact" size="lg">
                    {t('button')} →
                  </ButtonLink>
                </MagneticButton>
              </div>
            </div>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
