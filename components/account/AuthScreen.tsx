'use client';

import { BrandMark } from '@/components/BrandLogo';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const COPY = {
  fr: {
    brand: 'TUNISIA GO',
    titleBefore: 'Gardez vos road trips, ',
    titleEm: 'où que vous soyez.',
    benefits: [
      'Composez votre itinéraire et retrouvez-le sur tous vos appareils.',
      'Enregistrez vos lieux favoris sur la carte.',
      'Faites valider votre voyage gratuitement par un expert, sur WhatsApp.',
    ],
    tagline: 'Guide indépendant de la Tunisie',
    photo: 'Photo : Chott el Jerid',
    back: 'Retour au site',
    home: '/',
  },
  en: {
    brand: 'TUNISIA GO',
    titleBefore: 'Keep your road trips, ',
    titleEm: 'wherever you are.',
    benefits: [
      'Build your itinerary and find it again on all your devices.',
      'Save your favourite places on the map.',
      'Have your trip checked for free by an expert, on WhatsApp.',
    ],
    tagline: 'Independent guide to Tunisia',
    photo: 'Photo: Chott el Jerid',
    back: 'Back to the site',
    home: '/en',
  },
} as const;

const GREEN_CHECK = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#F0A58A"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="mt-0.5 shrink-0"
  >
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

/**
 * Sign-in and sign-up: a dark panel with the benefits on the left, the form card on the right
 * (the layout of the "connexion et espace compte" design).
 */
export default function AuthScreen({ photo, children }: { photo?: string; children: React.ReactNode }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  return (
    <main className="flex min-h-dvh flex-wrap bg-cream text-charcoal">
      <section className="relative min-h-[560px] min-w-0 flex-[1_1_520px] overflow-hidden bg-[#2A2824] text-cream lg:min-h-dvh">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(42,40,36,0.78)_0%,rgba(42,40,36,0.55)_45%,rgba(42,40,36,0.88)_100%)]"
        />
        <div className="relative flex min-h-[inherit] flex-col justify-between gap-12 p-8 sm:p-14">
          <a href={c.home} className="flex items-center gap-3 font-serif text-[22px] tracking-[0.04em]">
            <BrandMark size={32} animated={false} />
            {c.brand}
          </a>
          <div className="flex max-w-[460px] flex-col gap-8">
            <h1 className="font-serif text-[40px] font-normal leading-[1.05] sm:text-[52px]">
              {c.titleBefore}
              <em className="text-terracotta-300">{c.titleEm}</em>
            </h1>
            <ul className="flex flex-col gap-[18px]">
              {c.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3.5 text-[17px] leading-[1.45]">
                  {GREEN_CHECK}
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 text-[13px] text-[#D9D2C4]">
            <span>{c.tagline}</span>
            {photo && <span className="opacity-70">{c.photo}</span>}
          </div>
        </div>
      </section>
      <section className="flex min-w-0 flex-[1_1_520px] flex-col items-center justify-center gap-7 px-6 py-10 sm:px-14">
        <div className="flex w-full max-w-[420px] justify-end">
          <a href={c.home} className="text-sm text-[#5F5A52] no-underline hover:text-charcoal">
            {c.back}
          </a>
        </div>
        {children}
      </section>
    </main>
  );
}
