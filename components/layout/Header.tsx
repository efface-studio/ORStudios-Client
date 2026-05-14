'use client';

import { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent, LayoutGroup } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Container } from '@/components/ui/Container';

function NavLink({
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
        className={`text-sm transition-colors duration-200 ${
          isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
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
}

export function Header() {
  const tNav = useTranslations('nav');
  const tSite = useTranslations('site');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollActiveHref, setScrollActiveHref] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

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
    observerRef.current?.disconnect();
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setScrollActiveHref(visible[0].target.getAttribute('data-nav'));
        } else {
          const allSections = Array.from(document.querySelectorAll('[data-nav]'));
          const anyVisible = allSections.some((s) => {
            const rect = s.getBoundingClientRect();
            return rect.top < window.innerHeight && rect.bottom > 0;
          });
          if (!anyVisible) setScrollActiveHref(null);
        }
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: [0, 0.25, 0.5] },
    );
    observerRef.current = observer;
    const t = setTimeout(() => {
      document.querySelectorAll('[data-nav]').forEach((el) => observer.observe(el));
    }, 100);
    return () => { clearTimeout(t); observer.disconnect(); };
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
          backdropFilter: scrolled ? 'blur(14px)' : undefined,
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : undefined,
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
              className={`relative whitespace-nowrap pb-1 transition-colors duration-200 ${
                isLinkActive(link.href) ? 'text-fg' : 'text-fg-muted hover:text-fg'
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
