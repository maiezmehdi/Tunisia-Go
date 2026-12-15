'use client';

import { PLACE_BY_ID } from '@/data/tunisiaData';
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
  },
} as const;

const SUGGESTED = ['carthage', 'sidi-bou-said', 'dougga', 'el-jem', 'tozeur', 'djerba'];

const primaryBtn =
  'inline-flex items-center justify-center rounded-pill bg-terracotta-700 px-6 py-3 text-sm font-medium text-cream transition hover:bg-charcoal';
const secondaryBtn =
  'inline-flex items-center justify-center rounded-pill border border-charcoal/30 px-6 py-3 text-sm text-charcoal transition hover:bg-charcoal hover:text-cream';

/** Favourite places and the "Mon voyage" trip of a signed-in account. */
export default function AccountSaved({ part }: { part?: 'favorites' | 'trip' }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const favorites = useFavorites();
  const trip = useMyTrip();
  const prefix = locale === 'en' ? '/en' : '';
  const places = favorites.ids.flatMap((id) => (PLACE_BY_ID[id] ? [PLACE_BY_ID[id]] : []));
  const tripPlaces = trip.ids.flatMap((id) => (PLACE_BY_ID[id] ? [PLACE_BY_ID[id]] : []));
  const suggestions = SUGGESTED.flatMap((id) => (PLACE_BY_ID[id] ? [PLACE_BY_ID[id]] : [])).slice(0, 4);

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
          <h2 className="font-serif text-2xl">{c.trip}</h2>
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
            <>
              <p className="mt-2 text-sm text-charcoal-500">{c.stops(tripPlaces.length)}</p>
              <ul className="mt-3 divide-y divide-sand-200 rounded-3xl border border-sand-200 bg-white">
                {tripPlaces.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`${prefix}/lieux/${p.id}`}
                      className="flex min-h-12 items-center justify-between gap-3 px-5 py-2 text-[15px] text-charcoal transition hover:text-terracotta-700"
                    >
                      <span>{p.name}</span>
                      <span className="text-xs text-charcoal-500">{p.region}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href={`${prefix}/mon-voyage`} className={`mt-4 ${primaryBtn}`}>
                {c.open}
              </a>
              <p className="mt-3 text-xs text-charcoal-500">{c.saved}</p>
            </>
          )}
        </section>
      )}
    </div>
  );
}
