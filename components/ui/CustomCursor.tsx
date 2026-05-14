'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Cursor dot — very snappy
  const x = useSpring(mouseX, { stiffness: 2000, damping: 60 });
  const y = useSpring(mouseY, { stiffness: 2000, damping: 60 });

  // Trail ring — slight lag
  const trailX = useSpring(mouseX, { stiffness: 400, damping: 32 });
  const trailY = useSpring(mouseY, { stiffness: 400, damping: 32 });

  // Background glow — snappy, stays close to cursor
  const glowX = useSpring(mouseX, { stiffness: 400, damping: 35 });
  const glowY = useSpring(mouseY, { stiffness: 400, damping: 35 });

  // Convert px position to "background-position" percentage string
  const bgGradient = useTransform(
    [glowX, glowY],
    ([lx, ly]: number[]) =>
      `radial-gradient(500px circle at ${lx}px ${ly}px, rgba(229,255,61,0.11), rgba(122,184,255,0.04) 45%, transparent 70%)`,
  );

  useEffect(() => {
    function onMove(e: MouseEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      setHovering(
        !!(
          target.closest('a') ||
          target.closest('button') ||
          target.closest('[data-cursor-hover]')
        ),
      );
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <>
      {/* Full-viewport background gradient that follows the cursor */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[9990]"
        style={{ backgroundImage: bgGradient, mixBlendMode: 'screen' }}
      />

      {visible && (
        <>
          {/* Dot */}
          <motion.div
            className="pointer-events-none fixed z-[9999] mix-blend-difference"
            style={{ x, y, translateX: '-50%', translateY: '-50%' }}
          >
            <motion.div
              className="rounded-full bg-accent"
              animate={
                hovering
                  ? { width: 40, height: 40, opacity: 0.85 }
                  : { width: 8, height: 8, opacity: 1 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
            />
          </motion.div>

          {/* Trail ring */}
          <motion.div
            className="pointer-events-none fixed z-[9998]"
            style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
          >
            <motion.div
              className="rounded-full border border-accent/40"
              animate={
                hovering
                  ? { width: 72, height: 72, opacity: 0.5 }
                  : { width: 36, height: 36, opacity: 0.3 }
              }
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </motion.div>
        </>
      )}
    </>
  );
}
