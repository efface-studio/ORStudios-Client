import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { Marquee } from '@/components/ui/Marquee';
import { Hero } from '@/components/sections/Hero';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { GamesGrid } from '@/components/sections/GamesGrid';
import { NewsList } from '@/components/sections/NewsList';
import { CtaContact } from '@/components/sections/CtaContact';
import { getFeaturedGames } from '@/content/games';
import { getRecentNews } from '@/content/news';

const MARQUEE_A = [
  'ONE ROOM STUDIO', 'INDIE GAME DEVELOPMENT', 'CRAFTED IN SEOUL',
  'DEEP STORIES', 'SMALL TEAM', 'BIG WORLDS', 'SINCE 2024',
];
const MARQUEE_B = [
  'GAMES', 'PASSION', 'CRAFT', 'VISION', 'HEART',
  'PIXEL BY PIXEL', 'WORLD BUILDING', 'NARRATIVE DESIGN',
];

type Params = { locale: string };

export default async function HomePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeSections />;
}

function HomeSections() {
  const tHome = useTranslations('home');
  const tCommon = useTranslations('common');
  const featured = getFeaturedGames();
  const recent = getRecentNews(3);

  return (
    <>
      <Hero />

      <Marquee items={MARQUEE_A} />

      <div data-nav="/about">
        <AboutPreview />
      </div>

      <Marquee items={MARQUEE_B} reverse />

      <div data-nav="/games">
        <section className="py-24 sm:py-32">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <SectionHeading
                eyebrow={tHome('games.eyebrow')}
                title={tHome('games.title')}
              />
              <ButtonLink
                href="/games"
                variant="ghost"
                className="hidden sm:inline-flex"
              >
                {tCommon('viewAll')} →
              </ButtonLink>
            </div>
            <div className="mt-12">
              <GamesGrid games={featured} />
            </div>
          </Container>
        </section>
      </div>

      <Marquee items={MARQUEE_A} />

      <div data-nav="/news">
        <section className="py-24 sm:py-32">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <SectionHeading
                eyebrow={tHome('news.eyebrow')}
                title={tHome('news.title')}
              />
              <ButtonLink
                href="/news"
                variant="ghost"
                className="hidden sm:inline-flex"
              >
                {tCommon('viewAll')} →
              </ButtonLink>
            </div>
            <div className="mt-12">
              <NewsList items={recent} />
            </div>
          </Container>
        </section>
      </div>

      <CtaContact />
    </>
  );
}
