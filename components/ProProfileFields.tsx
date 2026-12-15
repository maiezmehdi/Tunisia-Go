'use client';

import { useMemo, useRef, useState } from 'react';

import { ActivityIcon, LanguageIcon, PriceIcon } from '@/components/ProIcons';
import RewriteButton from '@/components/RewriteButton';
import { PRICE_MAX, PRO_ACTIVITIES, PRO_LANGUAGES } from '@/lib/pros';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { resizeImage } from '@/lib/resizeImage';

export interface ProProfile {
  bio: string;
  experience: string;
  languages: string[];
  activities: string[];
  priceNote: string;
  placeId: string;
  /** Optional links or @names; the server turns them into full addresses. */
  facebook: string;
  instagram: string;
  tiktok: string;
  /** Path of the uploaded photo in storage, sent back when the entry is saved. */
  photoPath: string;
  /** What to show as the photo: the stored one, or the one just picked. */
  photoUrl: string;
}

const COPY = {
  fr: {
    photo: 'Photo du lieu ou de l’enseigne',
    photoHint:
      'La photo de votre agence, de votre bureau ou du lieu où vous accueillez les voyageurs. Elle est réduite automatiquement.',
    choose: 'Choisir une photo',
    change: 'Changer la photo',
    uploading: 'Envoi de la photo…',
    photoError: 'La photo n’a pas pu être envoyée. Essayez une autre image (JPEG ou PNG).',
    place: 'Ville ou région où vous exercez',
    placeSearch: 'Tapez une ville ou une région : Djerba, Tozeur, Cap Bon…',
    placeNoMatch: 'Aucun résultat. Essayez le nom de la ville ou de la région.',
    placeClear: 'Changer',
    placeHint:
      'Choisissez le lieu du site le plus proche de votre activité. Il place votre fiche sur la carte et vous fait apparaître sur les fiches de sa région. Sans lieu, vous n’apparaissez sur aucune fiche.',
    networks: 'Vos réseaux (facultatif)',
    networksHint: 'Un lien ou votre @nom. Ils s’affichent en icônes sur votre fiche.',
    bio: 'Présentation',
    bioHint: 'Qui vous êtes, ce que vous proposez, les langues que vous parlez.',
    experience: 'Expérience',
    languages: 'Langues parlées',
    activities: 'Types de sorties',
    price: 'Prix indicatif',
    priceHint:
      'Une phrase libre, par exemple « à partir de 60 DT la demi-journée ». Le prix final se discute avec le voyageur.',
    experienceHint: 'Depuis combien de temps, les régions et types de voyages que vous connaissez bien.',
  },
  en: {
    photo: 'Photo of the place or storefront',
    photoHint:
      'A photo of your agency, your office or the place where you welcome travellers. It is shrunk automatically.',
    choose: 'Choose a photo',
    change: 'Change the photo',
    uploading: 'Sending the photo…',
    photoError: 'The photo could not be sent. Try another image (JPEG or PNG).',
    place: 'City or region where you work',
    placeSearch: 'Type a city or region: Djerba, Tozeur, Cap Bon…',
    placeNoMatch: 'No match. Try the name of the city or region.',
    placeClear: 'Change',
    placeHint:
      'The site’s place closest to your activity. It puts your listing on the map and shows you on the fiches of its region. Without a place, you appear on no fiche.',
    networks: 'Your networks (optional)',
    networksHint: 'A link or your @name. They show as icons on your listing.',
    bio: 'About you',
    bioHint: 'Who you are, what you offer, the languages you speak.',
    experience: 'Experience',
    languages: 'Languages spoken',
    activities: 'Kinds of trips',
    price: 'Indicative price',
    priceHint:
      'One free sentence, for example “from 60 TND per half day”. The final price is agreed with the traveller.',
    experienceHint: 'How long you have been doing this, the regions and kinds of trips you know well.',
  },
} as const;

const field =
  'mt-1.5 w-full rounded-2xl border border-sand-200 bg-white px-4 py-2.5 text-[15px] text-charcoal outline-none transition placeholder:text-charcoal-300 focus:border-charcoal';

/** Photo, place of work and bio, shared by the sign-up form and the edit page. */
export default function ProProfileFields({
  accessToken,
  value,
  onChange,
  onExpired,
  bioMax,
  experienceMax,
}: {
  accessToken: string;
  value: ProProfile;
  onChange: (patch: Partial<ProProfile>) => void;
  onExpired: () => void;
  bioMax: number;
  experienceMax: number;
}) {
  const { locale, catalog } = useLocale();
  const c = COPY[locale];
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<'idle' | 'uploading' | 'error'>('idle');

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setState('uploading');
    try {
      const blob = await resizeImage(file, 1200, 600_000);
      const body = new FormData();
      body.set('accessToken', accessToken);
      body.set('photo', new File([blob], 'photo.jpg', { type: 'image/jpeg' }));
      const res = await fetch('/api/pro-photo', { method: 'POST', body });
      if (res.status === 401) return onExpired();
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { path: string };
      onChange({ photoPath: data.path, photoUrl: URL.createObjectURL(blob) });
      setState('idle');
    } catch {
      setState('error');
    }
  };

  const toggle = (key: 'languages' | 'activities', id: string) =>
    onChange({ [key]: value[key].includes(id) ? value[key].filter((x) => x !== id) : [...value[key], id] });

  const chips = (
    key: 'languages' | 'activities',
    label: string,
    list: readonly { id: string; fr: string; en: string }[],
    icon: React.ReactNode,
  ) => (
    <fieldset>
      <legend className="flex items-center gap-2 text-sm font-medium text-charcoal">
        {icon}
        {label}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {list.map((item) => {
          const on = value[key].includes(item.id);
          return (
            <label
              key={item.id}
              className={`cursor-pointer rounded-pill border px-3.5 py-1.5 text-sm transition ${
                on
                  ? 'border-charcoal bg-charcoal text-cream'
                  : 'border-sand-200 bg-white text-charcoal-700 hover:border-charcoal-300'
              }`}
            >
              <input type="checkbox" checked={on} onChange={() => toggle(key, item.id)} className="sr-only" />
              {item[locale]}
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    <>
      <div>
        <p className="text-sm font-medium text-charcoal">{c.photo}</p>
        <div className="mt-2 flex items-center gap-4">
          <span className="grid h-20 w-32 shrink-0 place-items-center overflow-hidden rounded-2xl border border-sand-200 bg-sand-50">
            {value.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value.photoUrl} alt="" className="h-full w-full object-cover" />
            ) : null}
          </span>
          <div>
            <button
              type="button"
              disabled={state === 'uploading'}
              onClick={() => input.current?.click()}
              className="rounded-pill border border-sand-200 px-4 py-1.5 text-sm text-charcoal-700 transition hover:border-charcoal-300 disabled:opacity-60"
            >
              {state === 'uploading' ? c.uploading : value.photoUrl ? c.change : c.choose}
            </button>
            <input
              ref={input}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic"
              className="sr-only"
              onChange={(e) => {
                void pick(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <p className="mt-1.5 text-xs text-charcoal-500">{c.photoHint}</p>
          </div>
        </div>
        {state === 'error' && (
          <p role="alert" className="mt-2 text-sm text-terracotta-700">
            {c.photoError}
          </p>
        )}
      </div>

      <PlaceSearch
        label={c.place}
        hint={c.placeHint}
        placeholder={c.placeSearch}
        none={c.placeNoMatch}
        clear={c.placeClear}
        value={value.placeId}
        onChange={(placeId) => onChange({ placeId })}
        className={field}
      />

      <div>
        <label className="block text-sm font-medium text-charcoal" htmlFor="pro-bio">
          {c.bio}
        </label>
        <textarea
          id="pro-bio"
          className={`${field} min-h-[120px] resize-y font-normal`}
          value={value.bio}
          maxLength={bioMax}
          onChange={(e) => onChange({ bio: e.target.value })}
        />
        <div className="flex items-start justify-between gap-4">
          <p className="mt-1 text-xs text-charcoal-500">{c.bioHint}</p>
          <span className="mt-1 shrink-0 text-xs text-charcoal-300">
            {value.bio.length}/{bioMax}
          </span>
        </div>
        <RewriteButton
          audience="visitor"
          value={value.bio}
          lang={locale}
          kind="bio"
          onAccept={(text) => onChange({ bio: text.slice(0, bioMax) })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-charcoal" htmlFor="pro-experience">
          {c.experience}
        </label>
        <textarea
          id="pro-experience"
          className={`${field} min-h-[90px] resize-y font-normal`}
          value={value.experience}
          maxLength={experienceMax}
          onChange={(e) => onChange({ experience: e.target.value })}
        />
        <div className="flex items-start justify-between gap-4">
          <p className="mt-1 text-xs text-charcoal-500">{c.experienceHint}</p>
          <span className="mt-1 shrink-0 text-xs text-charcoal-300">
            {value.experience.length}/{experienceMax}
          </span>
        </div>
        <RewriteButton
          audience="visitor"
          value={value.experience}
          lang={locale}
          kind="bio"
          onAccept={(text) => onChange({ experience: text.slice(0, experienceMax) })}
        />
      </div>

      {chips('languages', c.languages, PRO_LANGUAGES, <LanguageIcon className="text-charcoal-500" />)}
      {chips('activities', c.activities, PRO_ACTIVITIES, <ActivityIcon className="text-charcoal-500" />)}

      <fieldset>
        <legend className="text-sm font-medium text-charcoal">{c.networks}</legend>
        {(
          [
            ['facebook', 'Facebook'],
            ['instagram', 'Instagram'],
            ['tiktok', 'TikTok'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="mt-2 flex items-center gap-3 text-sm text-charcoal-700">
            <span className="w-20 shrink-0">{label}</span>
            <input
              className={`${field} !mt-0 font-normal`}
              value={value[key]}
              maxLength={200}
              autoCapitalize="none"
              autoCorrect="off"
              placeholder={key === 'facebook' ? 'facebook.com/…' : '@…'}
              onChange={(e) => onChange({ [key]: e.target.value })}
            />
          </label>
        ))}
        <span className="mt-1 block text-xs font-normal text-charcoal-500">{c.networksHint}</span>
      </fieldset>

      <label className="block text-sm font-medium text-charcoal">
        <span className="flex items-center gap-2">
          <PriceIcon className="text-charcoal-500" />
          {c.price}
        </span>
        <input
          className={`${field} font-normal`}
          value={value.priceNote}
          maxLength={PRICE_MAX}
          onChange={(e) => onChange({ priceNote: e.target.value })}
        />
        <span className="mt-1 block text-xs font-normal text-charcoal-500">{c.priceHint}</span>
      </label>
    </>
  );
}

const fold = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** A search box for the town or region, instead of a 95-line drop-down list. */
export function PlaceSearch({
  label,
  hint,
  placeholder,
  none,
  clear,
  value,
  onChange,
  className,
  id = 'pro-place',
}: {
  id?: string;
  label: string;
  hint: string;
  placeholder: string;
  none: string;
  clear: string;
  value: string;
  onChange: (placeId: string) => void;
  className: string;
}) {
  const { catalog, locale } = useLocale();
  const [query, setQuery] = useState('');
  const selected = value ? catalog.placeById[value] : undefined;
  const matches = useMemo(() => {
    const q = fold(query.trim());
    if (q.length < 2) return [];
    return catalog.places
      .filter((p) => fold(p.name).includes(q) || fold(p.region).includes(q))
      .sort((a, b) => a.region.localeCompare(b.region, locale) || a.name.localeCompare(b.name, locale))
      .slice(0, 8);
  }, [catalog.places, locale, query]);

  return (
    <div className="text-sm font-medium text-charcoal">
      <label htmlFor={id}>{label}</label>
      {selected ? (
        <div className="mt-1.5 flex items-center justify-between gap-3 rounded-2xl border border-charcoal bg-white px-4 py-2.5 font-normal">
          <span>
            {selected.name} <span className="text-charcoal-500">· {selected.region}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              onChange('');
              setQuery('');
            }}
            className="text-sm underline underline-offset-4"
          >
            {clear}
          </button>
        </div>
      ) : (
        <>
          <input
            id={id}
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={`${className} font-normal`}
          />
          {query.trim().length >= 2 && (
            <ul className="mt-2 overflow-hidden rounded-2xl border border-sand-200 bg-white font-normal shadow-soft">
              {matches.length === 0 && <li className="px-4 py-3 text-charcoal-500">{none}</li>}
              {matches.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onChange(p.id)}
                    className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-2 text-left transition hover:bg-sand-50"
                  >
                    <span>{p.name}</span>
                    <span className="text-charcoal-500">{p.region}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <span className="mt-1 block text-xs font-normal text-charcoal-500">{hint}</span>
    </div>
  );
}
