'use client';

import { BrandMark } from '@/components/BrandLogo';
import LanguageSwitch from '@/components/LanguageSwitch';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const COPY = {
  fr: { map: 'Carte', trips: 'Road trips', practical: 'Pratique', account: 'Mon compte', prefix: '' },
  en: { map: 'Map', trips: 'Road trips', practical: 'Practical', account: 'My account', prefix: '/en' },
} as const;

/** Top bar of the signed-in account: the brand, the three main pages and the account. */
export default function AccountHeader({
  email,
  publicHref,
}: {
  email: string;
  publicHref?: { href: string; label: string };
}) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const link = 'text-[15px] text-charcoal no-underline transition hover:text-terracotta-700';
  return (
    <header className="border-b border-sand-200 bg-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
        <a href={c.prefix || '/'} className="flex items-center gap-3 font-serif text-xl tracking-[0.04em]">
          <BrandMark size={32} animated={false} />
          TUNISIA GO
        </a>
        <nav aria-label="Tunisia Go" className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href={`${c.prefix}/explore`} className={link}>
            {c.map}
          </a>
          <a href={`${c.prefix}/road-trips`} className={link}>
            {c.trips}
          </a>
          {publicHref ? (
            <a href={publicHref.href} className={link}>
              {publicHref.label}
            </a>
          ) : (
            <a href={`${c.prefix}/pratique`} className={link}>
              {c.practical}
            </a>
          )}
          <LanguageSwitch />
          <span className="flex items-center gap-2.5 font-medium">
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-full bg-terracotta-700 text-sm font-semibold text-white"
            >
              {(email[0] ?? '?').toUpperCase()}
            </span>
            {c.account}
          </span>
        </nav>
      </div>
    </header>
  );
}
