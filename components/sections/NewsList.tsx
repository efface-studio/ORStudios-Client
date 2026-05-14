'use client';

import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import type { NewsItem } from '@/content/news';
import type { Locale } from '@/i18n/routing';
import { ease } from '@/lib/ease';

const categoryLabel: Record<NewsItem['category'], { ko: string; en: string }> = {
  announcement: { ko: '공지', en: 'Announcement' },
  devlog: { ko: '개발 일지', en: 'Devlog' },
  press: { ko: '보도자료', en: 'Press' },
};

export function NewsList({ items }: { items: NewsItem[] }) {
  const locale = useLocale() as Locale;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <motion.li
          key={item.slug}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: '-40px 0px' }}
          transition={{ duration: 0.55, delay: i * 0.08, ease }}
        >
          <motion.div whileHover="hover" initial="rest" animate="rest">
            <Link
              href={`/news/${item.slug}`}
              className="group flex flex-col gap-3 py-6 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <div className="flex items-center gap-3 sm:w-48 sm:shrink-0">
                <time dateTime={item.date} className="font-mono text-xs text-fg-subtle">
                  {item.date}
                </time>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] uppercase tracking-wider text-fg-muted">
                  {categoryLabel[item.category][locale]}
                </span>
              </div>

              <div className="flex-1">
                <motion.h3
                  className="font-display text-lg font-semibold tracking-tightest sm:text-xl"
                  variants={{ rest: { color: '#F5F5F7' }, hover: { color: '#E5FF3D' } }}
                  transition={{ duration: 0.2 }}
                >
                  {item.title[locale]}
                </motion.h3>
                <p className="mt-1 text-sm text-fg-muted">{item.excerpt[locale]}</p>
              </div>

              <motion.span
                className="text-fg-subtle"
                variants={{ rest: { x: 0, color: '#5C616B' }, hover: { x: 6, color: '#E5FF3D' } }}
                transition={{ duration: 0.25 }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>
        </motion.li>
      ))}
    </ul>
  );
}
