'use client';

import { useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { Link } from '@/i18n/routing';
import type { Game } from '@/content/games';
import type { Locale } from '@/i18n/routing';
import { ease } from '@/lib/ease';
import { getStoreIcon } from '@/components/ui/StoreIcons';

const statusKey: Record<Game['status'], string> = {
  released: 'common.released',
  'in-development': 'common.inDevelopment',
  announced: 'common.comingSoon',
};

export function GameCard({ game, index = 0 }: { game: Game; index?: number }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const accent = game.accentColor ?? '#E5FF3D';
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateXRaw = useTransform(mouseY, [0, 1], [7, -7]);
  const rotateYRaw = useTransform(mouseX, [0, 1], [-7, 7]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 280, damping: 28 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 280, damping: 28 });

  // Shine / glare
  const shineLeft = useTransform(mouseX, [0, 1], ['10%', '90%']);
  const shineTop = useTransform(mouseY, [0, 1], ['10%', '90%']);
  const shineGradient = useMotionTemplate`radial-gradient(circle at ${shineLeft} ${shineTop}, rgba(255,255,255,0.11) 0%, transparent 62%)`;
  const shineOpacity = useSpring(0, { stiffness: 200, damping: 24 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width);
    mouseY.set((e.clientY - top) / height);
  }

  function handleMouseEnter() {
    shineOpacity.set(1);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    shineOpacity.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px 0px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease }}
      style={{ perspective: '1000px', willChange: 'transform, opacity' }}
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', willChange: 'transform' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileHover="hover"
        initial="rest"
        animate="rest"
      >
        <Link
          href={`/games/${game.slug}`}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-bg-surface"
        >
          {/* Glow ring on hover */}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{ boxShadow: `0 0 0 1.5px ${accent}` }}
            variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={{ duration: 0.3 }}
          />

          {/* Outer glow shadow */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-2xl"
            style={{ boxShadow: `0 0 40px 0 ${accent}40` }}
            variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={{ duration: 0.4 }}
          />

          {/* Shine/glare overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
            style={{ background: shineGradient, opacity: shineOpacity }}
          />

          {/* Card face */}
          <motion.div
            className="relative aspect-[4/5] w-full overflow-hidden bg-bg-elevated"
            style={{
              backgroundImage: `linear-gradient(160deg, ${accent}22, transparent 60%), radial-gradient(circle at 30% 30%, ${accent}33, transparent 50%)`,
            }}
            variants={{ rest: { scale: 1 }, hover: { scale: 1.035 } }}
            transition={{ duration: 0.55, ease }}
          >
            <motion.div
              className="absolute inset-0 rounded-t-2xl"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${accent}1a, transparent 60%)`,
              }}
              variants={{ rest: { opacity: 0.5 }, hover: { opacity: 1 } }}
              transition={{ duration: 0.4 }}
            />
            <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />

            {/* Scanline on hover */}
            <motion.div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
              }}
              variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
              transition={{ duration: 0.3 }}
            />

            <div className="absolute left-5 top-5 z-10">
              <span className="rounded-full border border-line bg-bg-base/70 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-fg-muted backdrop-blur">
                {t(statusKey[game.status])}
              </span>
            </div>

            <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between">
              <motion.span
                className="font-display text-2xl font-semibold leading-none tracking-tightest sm:text-3xl"
                variants={{ rest: { color: '#F5F5F7' }, hover: { color: accent } }}
                transition={{ duration: 0.25 }}
              >
                {game.title[locale]}
              </motion.span>
              <motion.span
                className="text-fg-muted"
                variants={{
                  rest: { x: 0, color: '#9CA0A8' },
                  hover: { x: 5, color: accent },
                }}
                transition={{ duration: 0.25 }}
              >
                →
              </motion.span>
            </div>
          </motion.div>

          {/* Footer */}
          <div className="flex flex-col gap-3 p-5">
            <p className="text-sm text-fg-muted">{game.tagline[locale]}</p>
            <div className="flex flex-wrap gap-1.5">
              {game.platforms.map((p) => {
                const Icon = getStoreIcon(p);
                return (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[11px] text-fg-subtle"
                  >
                    {Icon && <Icon className="h-3 w-3" />}
                    {p}
                  </span>
                );
              })}
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}
