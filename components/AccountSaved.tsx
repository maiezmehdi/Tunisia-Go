'use client';

import CategoryGlyph from '@/components/CategoryGlyph';
import { PLACE_BY_ID } from '@/data/tunisiaData';
import { CATEGORY_COLORS } from '@/lib/categoryGlyphs';
import { formatDuration, formatKm, summarizeRoute } from '@/lib/geo';
import { googleMapsRouteUrl } from '@/lib/links';
import { shareUrl } from '@/lib/myTrip';
import { TOURIST_WHATSAPP } from '@/lib/touristOffer';
import { useState } from 'react';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { useFavorites } from '@/lib/favorites';
import { useMyTrip } from '@/lib/myTrip';

const COPY = {
  fr: {
    favorites: 'Mes lieux favoris',
    emptyFavoritesTitle: 'Aucun favori pour le moment',
    emptyFavorites: 'Touchez le cœur sur la fiche d’un lieu pour le retrouver ici.',
    trip: 'Mon voyage',
    emptyTripTitle: 'Votre carnet de voyage est vide',
    emptyTrip:
      'Ajoutez des lieux depuis la carte ou partez d’un road trip tout fait : vous pourrez ensuite le modifier.',
    suggestions: 'Pour commencer',
    explore: 'Explorer la carte',
    create: 'Créer mon itinéraire',
    roadTrips: 'Partir d’un road trip',
    stops: (n: number) => `${n} étape${n > 1 ? 's' : ''}`,
    open: 'Ouvrir mon voyage',
    addToTrip: 'Ajouter à mon voyage',
    inTrip: 'Dans mon voyage',
    saved: 'Enregistré dans votre compte : vous le retrouvez sur tous vos appareils.',
    eyebrow: 'Mon voyage',
    tripTitle: 'Mon road trip en Tunisie',
    share: 'Partager mon voyage',
    copied: 'Lien copié',
    maps: 'Ouvrir dans Google Maps',
    pdf: 'PDF',
    stepsLabel: 'étapes',
    driveLabel: 'de route',
    kmLabel: 'au total',
    myStops: 'Mes étapes',
    remove: 'Retirer de mon voyage',
    addStep: '+ Ajouter une étape (depuis mes favoris ou la carte)',
    validateTitle: 'Faites valider votre voyage',
    validateText: 'Un expert relit votre itinéraire et l’adapte à vos dates, gratuitement. Réponse sous 48 h.',
    validateCta: 'Envoyer sur WhatsApp',
    validateMessage: 'Bonjour, je voudrais faire valider mon voyage. Mes étapes : ',
    inFavorites: 'Dans vos favoris',
    add: 'Ajouter',
    seeFavorites: (n: number) => `Voir les ${n} favoris`,
  },
  en: {
    favorites: 'My favourite places',
    emptyFavoritesTitle: 'No favourites yet',
    emptyFavorites: 'Tap the heart on a place to find it here.',
    trip: 'My trip',
    emptyTripTitle: 'Your trip is empty',
    emptyTrip: 'Add places from the map or start from a ready-made road trip: you can change it afterwards.',
    suggestions: 'To get started',
    explore: 'Explore the map',
    create: 'Build my itinerary',
    roadTrips: 'Start from a road trip',
    stops: (n: number) => `${n} stop${n > 1 ? 's' : ''}`,
    open: 'Open my trip',
    addToTrip: 'Add to my trip',
    inTrip: 'In my trip',
    saved: 'Saved in your account: you will find it on all your devices.',
    eyebrow: 'My trip',
    tripTitle: 'My road trip in Tunisia',
    share: 'Share my trip',
    copied: 'Link copied',
    maps: 'Open in Google Maps',
    pdf: 'PDF',
    stepsLabel: 'stops',
    driveLabel: 'on the road',
    kmLabel: 'in total',
    myStops: 'My stops',
    remove: 'Remove from my trip',
    addStep: '+ Add a stop (from my favourites or the map)',
    validateTitle: 'Have your trip checked',
    validateText: 'An expert reads your itinerary and adapts it to your dates, for free. Reply within 48 h.',
    validateCta: 'Send on WhatsApp',
    validateMessage: 'Hello, I would like to have my trip checked. My stops: ',
    inFavorites: 'In your favourites',
    add: 'Add',
    seeFavorites: (n: number) => `See all ${n} favourites`,
  },
} as const;

const SUGGESTED = ['carthage', 'sidi-bou-said', 'dougga', 'el-jem', 'tozeur', 'djerba'];

const primaryBtn =
  'inline-flex items-center justify-center rounded-pill bg-terracotta-700 px-6 py-3 text-sm font-medium text-cream transition hover:bg-charcoal';
const secondaryBtn =
  'inline-flex items-center justify-center rounded-pill border border-charcoal/30 px-6 py-3 text-sm text-charcoal transition hover:bg-charcoal hover:text-cream';

/** Favourite places and the "Mon voyage" trip of a signed-in account. */
export default function AccountSaved({ part }: { part?: 'favorites' | 'trip' }) {
  const { locale, catalog } = useLocale();
  const c = COPY[locale];
  const byId = (id: string) => catalog.placeById[id] ?? PLACE_BY_ID[id];
  const favorites = useFavorites();
  const trip = useMyTrip();
  const prefix = locale === 'en' ? '/en' : '';
  const places = favorites.ids.flatMap((id) => (byId(id) ? [byId(id)] : []));
  const tripPlaces = trip.ids.flatMap((id) => (byId(id) ? [byId(id)] : []));
  const suggestions = SUGGESTED.flatMap((id) => (byId(id) ? [byId(id)] : [])).slice(0, 4);

  const emptyCard = (title: string, text: string, actions: React.ReactNode) => (
    <div className="rounded-3xl border border-terracotta-200 bg-terracotta-50 p-6 sm:p-8">
      <svg aria-hidden viewBox="0 0 48 48" fill="none" className="h-10 w-10 text-terracotta-700">
        <path
          d="M6 38c10 0 8-14 18-14s8-14 18-14"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <circle cx="6" cy="38" r="3" fill="currentColor" />
        <circle cx="42" cy="10" r="4" stroke="currentColor" strokeWidth="2" />
      </svg>
      <p className="mt-4 font-serif text-2xl text-charcoal">{title}</p>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-charcoal-700">{text}</p>
      <div className="mt-5 flex flex-wrap gap-3">{actions}</div>
    </div>
  );

  return (
    <div className="space-y-8">
      {part !== 'trip' && (
        <section>
          <h2 className="font-serif text-2xl">{c.favorites}</h2>
          {places.length === 0 ? (
            <div className="mt-3">
              {emptyCard(
                c.emptyFavoritesTitle,
                c.emptyFavorites,
                <a href={`${prefix}/explore`} className={primaryBtn}>
                  {c.explore}
                </a>,
              )}
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-sand-200 rounded-3xl border border-sand-200 bg-white">
              {places.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 px-5 py-2">
                  <a
                    href={`${prefix}/lieux/${p.id}`}
                    className="flex min-h-11 flex-1 items-center justify-between gap-3 text-[15px] text-charcoal transition hover:text-terracotta-700"
                  >
                    <span>{p.name}</span>
                    <span className="text-xs text-charcoal-500">{p.region}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => !trip.has(p.id) && trip.toggle(p.id)}
                    disabled={trip.has(p.id)}
                    className="shrink-0 rounded-pill border border-charcoal/30 px-3 py-1.5 text-xs text-charcoal transition hover:bg-charcoal hover:text-cream disabled:border-transparent disabled:text-charcoal-500 disabled:hover:bg-transparent disabled:hover:text-charcoal-500"
                  >
                    {trip.has(p.id) ? c.inTrip : c.addToTrip}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      {part !== 'favorites' && (
        <section>
          <h2 className={tripPlaces.length ? 'sr-only' : 'font-serif text-2xl'}>{c.trip}</h2>
          {tripPlaces.length === 0 ? (
            <div className="mt-3 space-y-6">
              {emptyCard(
                c.emptyTripTitle,
                c.emptyTrip,
                <>
                  <a href={`${prefix}/explore`} className={primaryBtn}>
                    {c.create}
                  </a>
                  <a href={`${prefix}/road-trips`} className={secondaryBtn}>
                    {c.roadTrips}
                  </a>
                </>,
              )}
              {suggestions.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal-500">{c.suggestions}</p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {suggestions.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-sand-200 bg-white px-4 py-2"
                      >
                        <a href={`${prefix}/lieux/${p.id}`} className="min-w-0 py-1.5 text-[15px] text-charcoal">
                          <span className="block truncate">{p.name}</span>
                          <span className="block text-xs text-charcoal-500">{p.region}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => !trip.has(p.id) && trip.toggle(p.id)}
                          aria-label={`${c.addToTrip} : ${p.name}`}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-charcoal/30 text-charcoal transition hover:bg-charcoal hover:text-cream"
                        >
                          +
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <TripDashboard places={tripPlaces} favorites={places} />
          )}
        </section>
      )}
    </div>
  );
}

const pill = 'inline-flex min-h-11 items-center justify-center rounded-pill px-[18px] text-sm font-medium transition';

/** The trip of a signed-in traveller: summary, stops in order, and what to do next. */
function TripDashboard({
  places,
  favorites,
}: {
  places: (typeof PLACE_BY_ID)[string][];
  favorites: (typeof PLACE_BY_ID)[string][];
}) {
  const { locale, catalog } = useLocale();
  const c = COPY[locale];
  const trip = useMyTrip();
  const prefix = locale === 'en' ? '/en' : '';
  const [copied, setCopied] = useState(false);
  const route = summarizeRoute(places);
  const legByTo = new Map(route.legs.map((l) => [l.toId, l]));
  const toAdd = favorites.filter((p) => !trip.has(p.id)).slice(0, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl(trip.ids));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt(c.share, shareUrl(trip.ids));
    }
  };
  const whatsapp = `https://wa.me/${TOURIST_WHATSAPP}?text=${encodeURIComponent(
    `${c.validateMessage}${places.map((p) => catalog.placeById[p.id]?.name ?? p.name).join(', ')}. ${shareUrl(trip.ids)}`,
  )}`;

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-700">{c.eyebrow}</p>
          <p className="font-serif text-[40px] leading-[1.1]">{c.tripTitle}</p>
          <p className="text-[15px] text-[#5F5A52]">{c.stops(places.length)}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={share}
            aria-live="polite"
            className={`${pill} bg-terracotta-700 text-white hover:bg-charcoal`}
          >
            {copied ? c.copied : c.share}
          </button>
          <a
            href={googleMapsRouteUrl(places)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pill} border border-[#CFC8BA] bg-white text-charcoal hover:border-charcoal`}
          >
            {c.maps}
          </a>
          <a
            href={`${prefix}/mon-voyage?print=1`}
            className={`${pill} border border-[#CFC8BA] bg-white text-charcoal hover:border-charcoal`}
          >
            {c.pdf}
          </a>
        </div>
      </div>

      <dl className="flex flex-wrap gap-3.5">
        {[
          [String(places.length), c.stepsLabel],
          [formatDuration(route.totalMinutes), c.driveLabel],
          [formatKm(route.totalKm), c.kmLabel],
        ].map(([value, label]) => (
          <div key={label} className="flex-[1_1_140px] rounded-2xl border border-sand-200 bg-white px-[18px] py-4">
            <dd className="font-serif text-[30px] leading-tight">{value}</dd>
            <dt className="text-[13px] text-[#5F5A52]">{label}</dt>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-start gap-7">
        <div className="flex min-w-0 flex-[2_1_420px] flex-col gap-3">
          <p className="font-serif text-[22px]">{c.myStops}</p>
          <ul className="flex flex-col gap-3">
            {places.map((p) => {
              const leg = legByTo.get(p.id);
              return (
                <li key={p.id} className="flex items-center gap-3.5 rounded-2xl border border-sand-200 bg-white p-3">
                  <a
                    href={`${prefix}/lieux/${p.id}`}
                    aria-hidden
                    tabIndex={-1}
                    className="grid h-[72px] w-[88px] shrink-0 place-items-center rounded-[10px] text-cream"
                    style={{ background: CATEGORY_COLORS[p.category] }}
                  >
                    <CategoryGlyph category={p.category} className="h-7 w-7" />
                  </a>
                  <a href={`${prefix}/lieux/${p.id}`} className="min-w-0 flex-1">
                    <span className="block truncate text-base font-semibold text-charcoal">
                      {catalog.placeById[p.id]?.name ?? p.name}
                    </span>
                    <span className="block text-[13px] text-[#5F5A52]">
                      {[p.region, p.visitDuration, leg ? `${formatKm(leg.km)} · ${formatDuration(leg.minutes)}` : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => trip.toggle(p.id)}
                    aria-label={`${c.remove} : ${p.name}`}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#5F5A52] transition hover:bg-sand-100 hover:text-charcoal"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </li>
              );
            })}
          </ul>
          <a
            href={`${prefix}/explore`}
            className="flex min-h-[52px] items-center justify-center rounded-2xl border-[1.5px] border-dashed border-[#CFC8BA] text-sm font-medium text-[#5F5A52] transition hover:border-charcoal hover:text-charcoal"
          >
            {c.addStep}
          </a>
        </div>

        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-[18px]">
          <div className="flex flex-col gap-3 rounded-[18px] bg-charcoal p-[22px] text-cream">
            <p className="font-serif text-[22px] leading-tight">{c.validateTitle}</p>
            <p className="text-sm leading-normal text-[#D9D2C4]">{c.validateText}</p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center rounded-pill bg-terracotta-300 text-sm font-semibold text-charcoal transition hover:bg-cream"
            >
              {c.validateCta}
            </a>
          </div>
          {favorites.length > 0 && (
            <div className="flex flex-col gap-3 rounded-[18px] border border-sand-200 bg-white p-5">
              <p className="text-[15px] font-semibold">{c.inFavorites}</p>
              <ul className="flex flex-col gap-2 text-sm">
                {toAdd.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">{catalog.placeById[p.id]?.name ?? p.name}</span>
                    <button
                      type="button"
                      onClick={() => trip.toggle(p.id)}
                      className="font-semibold text-terracotta-700 underline underline-offset-4"
                    >
                      {c.add}
                    </button>
                  </li>
                ))}
              </ul>
              <a href="#favoris" className="text-sm text-terracotta-700 underline underline-offset-4">
                {c.seeFavorites(favorites.length)}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
