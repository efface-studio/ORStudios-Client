'use client';

import { useState, useEffect, useRef, memo } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent, LayoutGroup } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Container } from '@/components/ui/Container';

const NavLink = memo(function NavLink({
  href,
  children,
  isActive,
}: {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <motion.div className="relative" whileHover="hover" initial="rest" animate="rest">
      <Link
        href={href as '/about'}
        className={`transition-all duration-200 ${
          isActive
            ? 'text-[15px] font-medium text-fg'
            : 'text-sm text-fg-muted hover:text-fg'
        }`}
      >
        {children}
      </Link>

      {isActive && (
        <motion.span
          layoutId="nav-active-dot"
          className="absolute -bottom-2 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-accent"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}

      {!isActive && (
        <motion.span
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent"
          variants={{ rest: { scaleX: 0, opacity: 0 }, hover: { scaleX: 1, opacity: 1 } }}
          transition={{ duration: 0.22 }}
        />
      )}
    </motion.div>
  );
});

export function Header() {
  const tNav = useTranslations('nav');
  const tSite = useTranslations('site');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollActiveHref, setScrollActiveHref] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, 'change', (v) => setScrolled(v > 0.005));

  const pathSegments = pathname.split('/').filter(Boolean);
  const cleanPath = pathSegments.length > 1 ? '/' + pathSegments.slice(1).join('/') : '/';
  const isHomePage = cleanPath === '/';

  useEffect(() => {
    if (!isHomePage) {
      setScrollActiveHref(null);
      return;
    }
    // Use scroll position to find the section whose center is closest to the viewport center —
    // more stable than IntersectionObserver which fires on every threshold crossing
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'));
      const mid = window.innerHeight / 2;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.85 || r.bottom < window.innerHeight * 0.15) return;
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestDist) { bestDist = dist; best = s; }
      });
      setScrollActiveHref(best ? (best as HTMLElement).getAttribute('data-nav') : null);
    };
    const onScroll = () => requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    const t = setTimeout(update, 50);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [isHomePage]);

  const links = [
    { href: '/about', label: tNav('about') },
    { href: '/games', label: tNav('games') },
    { href: '/news', label: tNav('news') },
    { href: '/careers', label: tNav('careers') },
    { href: '/contact', label: tNav('contact') },
  ] as const;

  function isLinkActive(href: string) {
    if (isHomePage) return scrollActiveHref === href;
    return cleanPath.startsWith(href);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Gradient fade — appears on scroll */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.45 }}
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.72) 55%, transparent 100%)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      />

      <Container className="relative flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-base font-semibold tracking-tightest text-fg transition-colors hover:text-accent"
        >
          {tSite('name')}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <LayoutGroup>
            {links.map((link) => (
              <NavLink key={link.href} href={link.href} isActive={isLinkActive(link.href)}>
                {link.label}
              </NavLink>
            ))}
          </LayoutGroup>
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher />
        </div>
      </Container>

      {/* Scroll progress — thin accent line */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1.5px] bg-accent/70"
        style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
      />

      {/* Mobile nav */}
      <div className="md:hidden">
        <Container className="relative flex gap-5 overflow-x-auto pb-2 pt-0 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative whitespace-nowrap pb-1 transition-all duration-200 ${
                isLinkActive(link.href)
                  ? 'text-[15px] font-medium text-fg'
                  : 'text-sm text-fg-muted hover:text-fg'
              }`}
            >
              {link.label}
              {isLinkActive(link.href) && (
                <span className="absolute -bottom-0.5 left-0 h-px w-full bg-accent" />
              )}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
