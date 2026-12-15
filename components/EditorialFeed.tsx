'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import type { ReactNode } from 'react';

import AddSpotLink from '@/components/AddSpotLink';
import MadeBy from '@/components/MadeBy';
import { bestMonthsLabel, seasonFor } from '@/data/seasons';
import type { Photo, Place } from '@/data/types';
import { track } from '@/lib/analytics';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { useMyTrip } from '@/lib/myTrip';

export interface EditorialFeedProps {
  places: Place[];
  photos: Record<string, Photo[]>;
  selectedId: string | null;
  onSelect: (placeId: string) => void;
  /** Travel month picked in the header (0 = January), if any. */
  month?: number | null;
  /** Month and category filters, shown just above the list. */
  filters?: ReactNode;
}

/** Magazine-style list shown next to the map in split mode. */
export default function EditorialFeed({
  places,
  photos,
  selectedId,
  onSelect,
  month = null,
  filters,
}: EditorialFeedProps) {
  const { t, locale, catalog } = useLocale();
  const trip = useMyTrip();
  return (
    <div className="no-scrollbar px-5 md:h-full md:overflow-y-auto pb-10 pt-5 sm:px-6">
      <div className="mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal-300">{t.journal}</p>
        <h2 className="mt-1.5 font-serif text-3xl leading-tight text-charcoal">
          {month === null ? t.placesWorthTheDrive(places.length) : t.placesToVisitIn(places.length, t.months[month])}
        </h2>
        {month !== null && <p className="mt-2 text-sm text-charcoal-500">{t.offSeasonHidden}</p>}
        <AddSpotLink from="journal-top" variant="text" className="mt-3">
          {t.missingPlace}
        </AddSpotLink>
      </div>

      {filters && <div className="mb-5">{filters}</div>}

      {places.length === 0 && (
        <p className="border-t border-sand-200 pt-6 text-sm text-charcoal-500">{t.noPlacesMatch}</p>
      )}

      <ul className="divide-y divide-sand-200 border-t border-sand-200">
        {places.map((place, i) => {
          const category = catalog.categoryById[place.category];
          const selected = place.id === selectedId;
          const cover = photos[place.id]?.[0];
          return (
            <motion.li
              key={place.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(i * 0.02, 0.2) }}
              className="relative"
            >
              <button
                type="button"
                onClick={() => onSelect(place.id)}
                aria-current={selected || undefined}
                className="group flex w-full gap-4 py-4 pr-12 text-left"
              >
                <Thumb src={cover?.src} name={place.name} />
                <span className="min-w-0 flex-1 py-0.5">
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-charcoal-300">
                    {category.label} · {place.region}
                  </span>
                  <span
                    className={`mt-1 block font-serif text-xl leading-tight transition ${
                      selected ? 'text-terracotta-700' : 'text-charcoal group-hover:text-terracotta-700'
                    }`}
                  >
                    {place.name}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm text-charcoal-500">{place.tagline}</span>
                  <span className="mt-1.5 block text-xs text-charcoal-300">
                    {place.visitDuration} ·{' '}
                    {month !== null && seasonFor(place.id, month) === 'best' ? (
                      <span className="text-charcoal-700">{t.bestIn(t.months[month])}</span>
                    ) : (
                      <>{t.bestPeriod(bestMonthsLabel(place.id, locale))}</>
                    )}
                  </span>
                </span>
              </button>
              {/* Quick add: the place joins "Mon voyage" without opening its sheet. */}
              <button
                type="button"
                onClick={() => {
                  const inTrip = trip.has(place.id);
                  trip.toggle(place.id);
                  track(inTrip ? 'trip_place_removed' : 'trip_place_added', { place: place.id, from: 'list' });
                }}
                aria-pressed={trip.has(place.id)}
                aria-label={trip.has(place.id) ? t.removeFromTrip : t.addToTrip}
                title={trip.has(place.id) ? t.removeFromTrip : t.addToTrip}
                className={`absolute right-0 top-4 grid h-9 w-9 place-items-center rounded-full border transition ${
                  trip.has(place.id)
                    ? 'border-charcoal bg-charcoal text-cream'
                    : 'border-charcoal-300 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-cream'
                }`}
              >
                <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3">
                  {trip.has(place.id) ? (
                    <path d="M1.5 6.2l3 3 6-6.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  ) : (
                    <path d="M6 1v10M1 6h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  )}
                </svg>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <div className="mt-8 rounded-3xl border border-sand-200 bg-sand-50 p-6">
        <p className="font-serif text-2xl leading-snug text-charcoal">{t.knowAPlace}</p>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
          {t.knowAPlaceHint} {t.spotBenefit}
        </p>
        <AddSpotLink from="journal-end" variant="primary" className="mt-5">
          {t.shareSecretSpot}
        </AddSpotLink>
      </div>

      <MadeBy className="mt-10 border-t border-sand-200 pt-5" />
    </div>
  );
}

/** List thumbnail. Without a photo (or if it fails to load), a quiet tile with the place's initial. */
export function Thumb({ src, name, small = false }: { src?: string; name: string; small?: boolean }) {
  const [failed, setFailed] = useState(false);
  const show = src && !failed;
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden border border-sand-200 bg-sand-50 ${
        small ? 'h-16 w-16 rounded-xl' : 'h-24 w-24 rounded-2xl'
      }`}
    >
      {show ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover grayscale-[15%] transition duration-500 group-hover:scale-105"
        />
      ) : (
        <span aria-hidden className={`font-serif italic text-charcoal-300 ${small ? 'text-2xl' : 'text-4xl'}`}>
          {name.replace(/^(le|la|les|l’|the)\s+/i, '').charAt(0)}
        </span>
      )}
    </span>
  );
}
