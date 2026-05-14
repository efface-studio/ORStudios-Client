import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Container } from '@/components/ui/Container';
import { news, getNewsBySlug } from '@/content/news';
import { routing, type Locale } from '@/i18n/routing';

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    news.map((n) => ({ locale, slug: n.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) return {};
  return {
    title: item.title[locale as Locale] ?? item.title.ko,
    description: item.excerpt[locale as Locale] ?? item.excerpt.ko,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!getNewsBySlug(slug)) notFound();
  return <NewsDetailContent slug={slug} />;
}

function NewsDetailContent({ slug }: { slug: string }) {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const item = getNewsBySlug(slug);
  if (!item) return null;

  return (
    <article>
      <Container className="py-24 sm:py-32">
        <Link
          href="/news"
          className="text-xs uppercase tracking-[0.18em] text-fg-muted hover:text-fg"
        >
          ← {t('backToList')}
        </Link>
        <div className="mt-6 flex items-center gap-3 text-sm text-fg-subtle">
          <time dateTime={item.date} className="font-mono">
            {item.date}
          </time>
          <span aria-hidden>·</span>
          <span className="uppercase tracking-wider">{item.category}</span>
        </div>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
          {item.title[locale]}
        </h1>
        <div className="mt-10 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-fg">
          {item.body[locale]}
        </div>
      </Container>
    </article>
  );
}
