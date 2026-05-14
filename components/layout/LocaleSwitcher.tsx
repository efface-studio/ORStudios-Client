'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { routing, type Locale } from '@/i18n/routing';
import { useTransition } from 'react';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const active = useLocale() as Locale;
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === active) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-line bg-bg-surface/70 p-1 text-xs font-medium"
      aria-label="Language switcher"
    >
      {routing.locales.map((loc) => {
        const isActive = loc === active;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => switchTo(loc)}
            disabled={isPending}
            className={`h-7 min-w-[2.25rem] rounded-full px-2 uppercase tracking-wide transition-colors ${
              isActive
                ? 'bg-accent text-bg-base'
                : 'text-fg-muted hover:text-fg'
            }`}
          >
            {loc}
          </button>
        );
      })}
    </div>
  );
}
