import type { Metadata } from 'next';
import { useLocale, useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/ui/Container';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { ContactForm } from '@/components/sections/ContactForm';
import { siteConfig } from '@/lib/siteConfig';
import type { Locale } from '@/i18n/routing';

type Params = { locale: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactContent />;
}

function ContactContent() {
  const t = useTranslations('contact');
  const locale = useLocale() as Locale;

  const channels = [
    { label: t('business'), email: siteConfig.email.business },
    { label: t('press'), email: siteConfig.email.press },
    { label: t('general'), email: siteConfig.email.careers },
  ];

  return (
    <Container className="py-24 sm:py-32">
      {/* Header */}
      <AnimateIn>
        <header className="max-w-3xl">
          <span className="eyebrow">{t('title')}</span>
          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
            {t('lead')}
          </h1>
        </header>
      </AnimateIn>

      {/* Email channels */}
      <AnimateIn delay={0.1}>
        <section className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={`mailto:${c.email}`}
              className="group flex flex-col gap-3 bg-bg-surface p-8 transition-colors hover:bg-bg-elevated"
            >
              <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
                {c.label}
              </div>
              <div className="font-display text-xl font-semibold tracking-tightest group-hover:text-accent transition-colors">
                {c.email}
              </div>
            </a>
          ))}
        </section>
      </AnimateIn>

      {/* Phone + Address */}
      <AnimateIn delay={0.15}>
        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-bg-surface p-8">
            <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
              {locale === 'ko' ? '전화' : 'Phone'}
            </div>
            <a
              href={`tel:${siteConfig.phone}`}
              className="mt-2 block font-display text-xl font-semibold tracking-tightest hover:text-accent transition-colors"
            >
              {siteConfig.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-bg-surface p-8">
            <div className="text-[11px] uppercase tracking-[0.18em] text-accent">
              {locale === 'ko' ? '주소' : 'Address'}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-fg">
              {siteConfig.address[locale]}
            </p>
          </div>
        </section>
      </AnimateIn>

      {/* Inquiry form */}
      <AnimateIn delay={0.2} className="mt-16">
        <ContactForm />
      </AnimateIn>

      {/* Social */}
      <AnimateIn delay={0.25}>
        <section className="mt-14">
          <div className="text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
            {t('follow')}
          </div>
          <ul className="mt-6 flex flex-wrap gap-3">
            {siteConfig.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center rounded-full border border-line bg-bg-surface px-4 text-sm text-fg-muted hover:border-fg-muted hover:text-fg transition-colors"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      </AnimateIn>
    </Container>
  );
}
