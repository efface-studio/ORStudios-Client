import type { Metadata } from 'next';
import { useLocale, useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/lib/siteConfig';
import type { Locale } from '@/i18n/routing';

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('title') };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations('about');
  const locale = useLocale() as Locale;
  const values = t.raw('values.items') as string[];

  return (
    <Container className="py-24 sm:py-32">
      <header className="max-w-3xl">
        <span className="eyebrow">{t('title')}</span>
        <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
          {t('lead')}
        </h1>
      </header>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-bg-surface p-8">
          <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
            {t('mission.title')}
          </div>
          <p className="mt-4 text-lg leading-relaxed">{t('mission.body')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-bg-surface p-8">
          <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
            {t('vision.title')}
          </div>
          <p className="mt-4 text-lg leading-relaxed">{t('vision.body')}</p>
        </div>
      </div>

      <div className="mt-12">
        <div className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
          {t('values.title')}
        </div>
        <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {values.map((v, i) => (
            <li
              key={v}
              className="flex items-center gap-4 bg-bg-surface p-6 text-lg"
            >
              <span className="font-mono text-xs text-fg-subtle">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Business registration info */}
      <div className="mt-20 border-t border-line pt-10">
        <div className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
          {t('bizTitle')}
        </div>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs text-fg-subtle">{locale === 'ko' ? '회사명' : 'Company'}</dt>
            <dd className="mt-1 text-fg">{siteConfig.legalName[locale]}</dd>
          </div>
          <div>
            <dt className="text-xs text-fg-subtle">{locale === 'ko' ? '사업자등록번호' : 'Business Reg. No.'}</dt>
            <dd className="mt-1 text-fg">{siteConfig.businessNumber}</dd>
          </div>
          <div>
            <dt className="text-xs text-fg-subtle">{locale === 'ko' ? '업종' : 'Business Type'}</dt>
            <dd className="mt-1 text-fg">{siteConfig.businessTypes[locale].join(', ')}</dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs text-fg-subtle">{locale === 'ko' ? '주소' : 'Address'}</dt>
            <dd className="mt-1 text-fg">{siteConfig.address[locale]}</dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
