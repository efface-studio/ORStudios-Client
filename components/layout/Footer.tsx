import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/lib/siteConfig';
import type { Locale } from '@/i18n/routing';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-line bg-bg-surface/50">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="font-display text-lg font-semibold tracking-tightest">
              {siteConfig.legalName[locale]}
            </div>
            <p className="mt-3 max-w-sm text-sm text-fg-muted">
              {t('site.description')}
            </p>
            <div className="mt-4 space-y-1 text-xs text-fg-subtle">
              <div>{locale === 'ko' ? '사업자등록번호' : 'Business Reg. No.'} {siteConfig.businessNumber}</div>
              <div>{siteConfig.businessTypes[locale].join(' · ')}</div>
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-subtle">
              {t('nav.contact')}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-fg-muted">
              <li>
                <a href={`mailto:${siteConfig.email.business}`} className="hover:text-fg">
                  {siteConfig.email.business}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-fg">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="leading-relaxed">{siteConfig.address[locale]}</li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-subtle">
              {t('contact.follow')}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-fg-muted">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-fg"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center">
          <div>
            © {year} {siteConfig.legalName[locale]}. {t('footer.rights')}
          </div>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-fg-muted">
              {t('nav.about')}
            </Link>
            <Link href="/careers" className="hover:text-fg-muted">
              {t('nav.careers')}
            </Link>
            <Link href="/contact" className="hover:text-fg-muted">
              {t('nav.contact')}
            </Link>
            <span className="text-line">|</span>
            <span>
              {locale === 'ko' ? '제작' : 'Built by'}{' '}
              <a
                href="https://efface.dev"
                target="_blank"
                rel="noreferrer noopener"
                className="text-fg-muted transition-colors hover:text-accent"
              >
                efface
              </a>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
