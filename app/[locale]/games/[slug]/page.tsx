import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Container } from '@/components/ui/Container';
import { games, getGameBySlug } from '@/content/games';
import { getStoreIcon } from '@/components/ui/StoreIcons';
import { routing, type Locale } from '@/i18n/routing';

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    games.map((g) => ({ locale, slug: g.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};
  const title = game.title[locale as Locale] ?? game.title.ko;
  const description = game.summary[locale as Locale] ?? game.summary.ko;
  return { title, description };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const game = getGameBySlug(slug);
  if (!game) notFound();
  return <GameDetailContent slug={slug} />;
}

const statusKey: Record<string, string> = {
  released: 'common.released',
  'in-development': 'common.inDevelopment',
  announced: 'common.comingSoon',
};

function GameDetailContent({ slug }: { slug: string }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const game = getGameBySlug(slug);
  if (!game) return null;

  return (
    <article>
      <section
        className="relative isolate overflow-hidden border-b border-line"
        style={{
          backgroundImage: `linear-gradient(160deg, ${game.accentColor ?? '#1A1A1F'}33, transparent 60%)`,
        }}
      >
        <div aria-hidden className="absolute inset-0 bg-noise opacity-20" />
        <Container className="relative py-24 sm:py-32">
          <Link
            href="/games"
            className="text-xs uppercase tracking-[0.18em] text-fg-muted hover:text-fg"
          >
            ← {t('common.backToList')}
          </Link>
          <h1 className="mt-6 max-w-4xl text-balance font-display text-5xl font-semibold leading-[0.95] tracking-tightest sm:text-7xl">
            {game.title[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-fg-muted">
            {game.tagline[locale]}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="rounded-full border border-line bg-bg-base/60 px-3 py-1 text-xs uppercase tracking-wider text-fg-muted backdrop-blur">
              {t(statusKey[game.status])}
            </span>
            {game.platforms.map((p) => {
              const Icon = getStoreIcon(p);
              return (
                <span
                  key={p}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-base/60 px-3 py-1 text-xs text-fg-muted backdrop-blur"
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {p}
                </span>
              );
            })}
          </div>
        </Container>
      </section>

      <Container className="grid gap-16 py-20 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="text-lg leading-relaxed text-fg">
            {game.description[locale]}
          </p>
        </div>
        <aside className="md:col-span-4">
          <dl className="space-y-6 rounded-2xl border border-line bg-bg-surface p-6 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
                {t('games.detail.status')}
              </dt>
              <dd className="mt-1 text-fg">{t(statusKey[game.status])}</dd>
            </div>
            {game.releaseDate ? (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
                  {t('games.detail.releaseDate')}
                </dt>
                <dd className="mt-1 text-fg">{game.releaseDate}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
                {t('games.detail.platforms')}
              </dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {game.platforms.map((p) => {
                  const Icon = getStoreIcon(p);
                  return (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[11px] text-fg-muted"
                    >
                      {Icon && <Icon className="h-3 w-3" />}
                      {p}
                    </span>
                  );
                })}
              </dd>
            </div>
            {game.storeLinks && game.storeLinks.length > 0 ? (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
                  {t('games.detail.stores')}
                </dt>
                <dd className="mt-3 flex flex-col gap-2">
                  {game.storeLinks.map((s) => {
                    const Icon = getStoreIcon(s.label);
                    return (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center gap-3 rounded-xl border border-line bg-bg-elevated px-4 py-3 text-sm text-fg transition-colors hover:border-fg-muted hover:bg-bg-surface"
                      >
                        {Icon && (
                          <Icon className="h-5 w-5 shrink-0 text-fg-muted group-hover:text-fg transition-colors" />
                        )}
                        <span className="font-medium">{s.label}</span>
                        <span className="ml-auto text-fg-subtle group-hover:text-fg transition-colors">↗</span>
                      </a>
                    );
                  })}
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>
      </Container>
    </article>
  );
}
