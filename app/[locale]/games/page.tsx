import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { GamesGrid } from '@/components/sections/GamesGrid';
import { games } from '@/content/games';

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'games' });
  return { title: t('title') };
}

export default async function GamesPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GamesContent />;
}

function GamesContent() {
  const t = useTranslations('games');

  return (
    <Container className="py-24 sm:py-32">
      <header className="max-w-3xl">
        <span className="eyebrow">{t('title')}</span>
        <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
          {t('lead')}
        </h1>
      </header>

      <div className="mt-16">
        <GamesGrid games={games} />
      </div>
    </Container>
  );
}
