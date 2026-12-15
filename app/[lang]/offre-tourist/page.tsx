import type { Metadata } from 'next';

import BrandLogo from '@/components/BrandLogo';
import LanguageSwitch from '@/components/LanguageSwitch';
import MadeBy from '@/components/MadeBy';
import SoundToggle from '@/components/SoundToggle';
import TouristGuideButton from '@/components/TouristGuideButton';
import TouristWhatsAppButton from '@/components/TouristWhatsAppButton';
import { isLocale, type Locale } from '@/lib/i18n/config';
import { localePath, pageMetadata } from '@/lib/seo';

const COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    brandTag: string;
    backToMap: string;
    title: string;
    lead: string;
    facts: string[];
    stepsTitle: string;
    steps: { title: string; text: string }[];
    sendTitle: string;
    send: string[];
    guideTitle: string;
    guideText: string;
    footnote: string;
    legal: string;
  }
> = {
  fr: {
    metaTitle: 'Offre Tourist : guide road trip et itinéraire sur mesure gratuits · Tunisia Go',
    metaDescription:
      'Vous venez de Tourist ? Recevez gratuitement un guide road trip et un itinéraire sur mesure par WhatsApp, sans engagement, avec une réponse sous 48 h.',
    brandTag: 'Offre Tourist',
    backToMap: 'Retour à la carte',
    title: 'Votre itinéraire sur mesure, gratuit',
    lead: 'Vous venez de Tourist ? Voici l’offre de Tunisia Go : un guide road trip à télécharger, puis un itinéraire adapté à vos dates et à vos envies, envoyé par WhatsApp.',
    facts: ['Gratuit', 'Sans engagement', 'Réponse sous 48 h'],
    stepsTitle: 'Comment ça marche',
    steps: [
      { title: 'Écrivez-nous sur WhatsApp', text: 'Le bouton ci-dessus ouvre la conversation avec le message déjà prêt.' },
      { title: 'Dites que vous venez de Tourist', text: 'Le message le précise déjà : gardez simplement la première phrase.' },
      {
        title: 'Envoyez vos dates, votre région et vos centres d’intérêt',
        text: 'Complétez les points de suspension. Nous vous répondons avec un itinéraire sur mesure sous 48 h.',
      },
    ],
    sendTitle: 'Ce qu’il nous faut',
    send: [
      'Vos dates, ou la période et le nombre de jours',
      'La région qui vous attire, ou celle où vous arrivez',
      'Vos centres d’intérêt : sites romains, nature, désert, mer, artisanat, cuisine…',
    ],
    guideTitle: 'Le guide : « Nord sauvage »',
    guideText:
      'Un road trip dans le nord de la Tunisie, de Bizerte à la Kroumirie, avec Dougga et les sites romains du nord-ouest. Les informations viennent des fiches du site ; ce qui n’est pas confirmé n’y figure pas.',
    footnote:
      'Tunisia Go est un guide indépendant : il ne vend ni voyage ni réservation. L’itinéraire est un conseil gratuit, à vérifier (horaires, accès, tarifs) avant de partir.',
    legal: 'Mentions légales et conditions d’utilisation',
  },
  en: {
    metaTitle: 'Tourist offer: free road trip guide and tailor-made itinerary · Tunisia Go',
    metaDescription:
      'Coming from Tourist? Get a free road trip guide and a tailor-made itinerary on WhatsApp, with no obligation and a reply within 48 hours.',
    brandTag: 'Tourist offer',
    backToMap: 'Back to the map',
    title: 'Your tailor-made itinerary, free',
    lead: 'Coming from Tourist? Here is the Tunisia Go offer: a road trip guide to download, then an itinerary built around your dates and interests, sent on WhatsApp.',
    facts: ['Free', 'No obligation', 'Reply within 48 hours'],
    stepsTitle: 'How it works',
    steps: [
      { title: 'Message us on WhatsApp', text: 'The button above opens the chat with the message already written.' },
      { title: 'Say you come from Tourist', text: 'The message already says it: just keep the first sentence.' },
      {
        title: 'Send your dates, region and interests',
        text: 'Fill in the dots. We reply with a tailor-made itinerary within 48 hours.',
      },
    ],
    sendTitle: 'What we need',
    send: [
      'Your dates, or the period and the number of days',
      'The region that draws you, or where you arrive',
      'Your interests: Roman sites, nature, desert, sea, crafts, food…',
    ],
    guideTitle: 'The guide: “Wild North”',
    guideText:
      'A road trip in northern Tunisia, from Bizerte to the Kroumirie hills, with Dougga and the Roman sites of the north-west. The information comes from the site’s own pages; anything not confirmed is left out. The guide is written in French.',
    footnote:
      'Tunisia Go is an independent guide: it does not sell trips or bookings. The itinerary is free advice, to check (opening times, access, prices) before you go.',
    legal: 'Legal notice and terms of use',
  },
};

type Params = { params: Promise<{ lang: string }> };

async function localeOf(params: Params['params']): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : 'fr';
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await localeOf(params);
  return pageMetadata({
    lang,
    path: '/offre-tourist',
    title: COPY[lang].metaTitle,
    description: COPY[lang].metaDescription,
  });
}

export default async function TouristOfferPage({ params }: Params) {
  const lang = await localeOf(params);
  const c = COPY[lang];
  const lp = (path: string) => localePath(path, lang);
  return (
    <main className="min-h-dvh bg-cream text-charcoal">
      <header className="border-b border-sand-200">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <BrandLogo tag={c.brandTag} size={40} compact />
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden sm:inline-flex">
              <SoundToggle />
            </span>
            <LanguageSwitch />
            <a
              href={lp('/explore')}
              className="text-sm text-charcoal-500 underline-offset-4 transition hover:text-charcoal hover:underline"
            >
              {c.backToMap}
            </a>
          </div>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-4 pb-24 pt-12 sm:px-6">
        <h1 className="font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl">{c.title}</h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-charcoal-700">{c.lead}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {c.facts.map((f) => (
            <li key={f} className="rounded-pill border border-sand-200 px-3.5 py-1 text-sm text-charcoal-700">
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <TouristWhatsAppButton source="offre-tourist" />
          <TouristGuideButton />
        </div>

        <section className="mt-14 border-t border-sand-200 pt-8">
          <h2 className="font-serif text-2xl">{c.stepsTitle}</h2>
          <ol className="mt-5 space-y-5">
            {c.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-sand-300 font-serif text-base"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium">{s.title}</h3>
                  <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-charcoal-700">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 border-t border-sand-200 pt-8">
          <h2 className="font-serif text-2xl">{c.sendTitle}</h2>
          <ul className="mt-4 max-w-xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-charcoal-700">
            {c.send.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 border-t border-sand-200 pt-8">
          <h2 className="font-serif text-2xl">{c.guideTitle}</h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-charcoal-700">{c.guideText}</p>
          <TouristGuideButton className="mt-5" />
        </section>

        <p className="mt-12 max-w-2xl border-t border-sand-200 pt-6 text-sm leading-relaxed text-charcoal-500">
          {c.footnote}{' '}
          <a
            href={lp('/mentions-legales')}
            className="underline decoration-sand-300 underline-offset-4 hover:decoration-charcoal"
          >
            {c.legal}
          </a>
          .
        </p>
      </article>
      <footer className="border-t border-sand-200">
        <MadeBy className="mx-auto max-w-3xl px-4 py-6 sm:px-6" />
      </footer>
    </main>
  );
}
