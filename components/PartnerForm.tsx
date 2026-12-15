'use client';

import { useEffect, useRef, useState } from 'react';

import { PlaceSearch } from '@/components/ProProfileFields';
import { PARTNER_DESCRIPTION_MAX, PARTNER_TYPES } from '@/lib/partners';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { resizeImage } from '@/lib/resizeImage';

const COPY = {
  fr: {
    lead: 'Présentez votre établissement. Nous vérifions la fiche avant de la publier, puis elle apparaîtra dans la section Partenaires.',
    type: 'Type d’établissement',
    name: 'Nom de l’établissement',
    place: 'Ville ou région',
    placeSearch: 'Tapez une ville ou une région : Djerba, Tozeur, Cap Bon…',
    placeNoMatch: 'Aucun résultat. Essayez le nom de la ville ou de la région.',
    placeClear: 'Changer',
    placeHint: 'Choisissez le lieu du site le plus proche. Il place votre fiche sur la carte.',
    nextType: 'choisir le type d’établissement',
    nextName: 'indiquer le nom',
    nextPlace: 'choisir la ville ou la région',
    nextPhoto: 'ajouter une photo',
    nextDescription: 'écrire une description',
    nextContact: 'ajouter un WhatsApp ou un site',
    nextStep: (what: string) => `Prochain pas : ${what}. Une fois envoyée, nous la vérifions sous 48 h.`,
    nextReady: 'Tout est rempli : cochez la case ci-dessous, puis envoyez la fiche. Nous la vérifions sous 48 h.',
    badgePublished: 'Fiche publiée',
    badgeReview: 'Fiche en vérification',
    badgeDraft: 'Fiche en préparation',
    complete: (n: number) => `Votre fiche est complète à ${n} %.`,
    completeLabel: 'Fiche complète',
    addPhotos: 'Ajouter ma photo',
    namePlaceholder: 'Nom de votre établissement',
    contact: 'Contact',
    contactRule: ': au moins un des deux',
    whatsappPlaceholder: 'WhatsApp : +216 …',
    websitePlaceholder: 'Site web : https://…',
    savedAt: (t: string) => `Enregistré à ${t}`,
    leadNew: 'Nous vérifions la fiche avant de la publier.',
    saveExisting: 'Enregistrer les modifications',
    photoTitle: 'Photos',
    photoLead: 'Une belle photo fait la différence : c’est la première chose que voient les voyageurs.',
    photoTips: [
      'Format paysage (4:3 de préférence), au moins 1 200 px de large.',
      'JPEG, PNG, WebP ou HEIC. La photo est réduite automatiquement (environ 600 Ko).',
      'Une photo de votre établissement ou de votre accueil, sans texte ni logo en surimpression.',
    ],
    preview: 'Ce que verront les voyageurs',
    previewName: 'Nom de l’établissement',
    previewText: 'Votre description apparaîtra ici.',
    previewCta: 'Écrire sur WhatsApp',
    previewPhoto: 'Photo principale',
    counter: (n: number, max: number) => `${n} / ${max}`,
    photo: 'Photo',
    choose: 'Choisir une photo',
    change: 'Changer la photo',
    uploading: 'Envoi de la photo…',
    photoError: 'La photo n’a pas pu être envoyée. Essayez une autre image (JPEG ou PNG).',
    description: 'Description',
    descriptionHint: 'Quelques phrases : ce que vous proposez, pour qui, ce qui vous distingue.',
    whatsapp: 'Numéro WhatsApp',
    whatsappHint: 'Avec l’indicatif du pays, par exemple +216 …',
    website: 'Site web',
    contactHint: 'Indiquez au moins un des deux contacts.',
    consent: 'J’accepte que ces informations soient affichées publiquement sur Tunisia Go une fois la fiche vérifiée.',
    save: 'Envoyer pour vérification',
    sending: 'Envoi…',
    remove: 'Retirer ma fiche',
    confirmRemove: 'Oui, retirer',
    cancel: 'Annuler',
    loading: 'Chargement…',
    statusPending: 'Fiche reçue : nous la vérifions avant de la publier.',
    statusPublished: 'Fiche vérifiée. Elle sera affichée dans la section Partenaires.',
    statusHidden: 'Cette fiche a été masquée. Contactez-nous si vous pensez qu’il y a une erreur.',
    saved: 'Merci, c’est enregistré. Nous vérifions la fiche avant de la publier.',
    removed: 'Votre fiche a été retirée.',
    invalid: 'Vérifiez le nom et le type de l’établissement.',
    invalidContact: 'Le numéro WhatsApp ou le site ne semble pas valide.',
    needContact: 'Indiquez un numéro WhatsApp ou un site web.',
    needConsent: 'Cochez la case pour autoriser l’affichage.',
    expired: 'Votre connexion a expiré. Reconnectez-vous.',
    failed: 'Cela n’a pas abouti. Réessayez dans un instant.',
  },
  en: {
    lead: 'Present your business. We check the listing before publishing it, then it will appear in the Partners section.',
    type: 'Type of business',
    name: 'Name of the business',
    place: 'City or region',
    placeSearch: 'Type a city or region: Djerba, Tozeur, Cap Bon…',
    placeNoMatch: 'No match. Try the name of the city or region.',
    placeClear: 'Change',
    placeHint: 'Choose the closest place of the site. It puts your listing on the map.',
    nextType: 'choose the type of business',
    nextName: 'enter the name',
    nextPlace: 'choose the city or region',
    nextPhoto: 'add a photo',
    nextDescription: 'write a description',
    nextContact: 'add a WhatsApp number or a website',
    nextStep: (what: string) => `Next step: ${what}. Once sent, we check it within 48 h.`,
    nextReady: 'Everything is filled in: tick the box below, then send the listing. We check it within 48 h.',
    badgePublished: 'Listing published',
    badgeReview: 'Listing under review',
    badgeDraft: 'Listing in preparation',
    complete: (n: number) => `Your listing is ${n}% complete.`,
    completeLabel: 'Listing completeness',
    addPhotos: 'Add my photo',
    namePlaceholder: 'Name of your business',
    contact: 'Contact',
    contactRule: ': at least one of the two',
    whatsappPlaceholder: 'WhatsApp: +216 …',
    websitePlaceholder: 'Website: https://…',
    savedAt: (t: string) => `Saved at ${t}`,
    leadNew: 'We check the listing before publishing it.',
    saveExisting: 'Save changes',
    photoTitle: 'Photos',
    photoLead: 'A good photo makes the difference: it is the first thing travellers see.',
    photoTips: [
      'Landscape format (4:3 preferably), at least 1,200 px wide.',
      'JPEG, PNG, WebP or HEIC. The photo is shrunk automatically (about 600 KB).',
      'A photo of your business or your welcome, with no text or logo over it.',
    ],
    preview: 'What travellers will see',
    previewName: 'Name of the business',
    previewText: 'Your description will appear here.',
    previewCta: 'Write on WhatsApp',
    previewPhoto: 'Main photo',
    counter: (n: number, max: number) => `${n} / ${max}`,
    photo: 'Photo',
    choose: 'Choose a photo',
    change: 'Change the photo',
    uploading: 'Sending the photo…',
    photoError: 'The photo could not be sent. Try another image (JPEG or PNG).',
    description: 'Description',
    descriptionHint: 'A few sentences: what you offer, for whom, what sets you apart.',
    whatsapp: 'WhatsApp number',
    whatsappHint: 'With the country code, for example +216 …',
    website: 'Website',
    contactHint: 'Give at least one of the two contacts.',
    consent: 'I agree that this information is shown publicly on Tunisia Go once the listing is checked.',
    save: 'Send for review',
    sending: 'Sending…',
    remove: 'Remove my listing',
    confirmRemove: 'Yes, remove',
    cancel: 'Cancel',
    loading: 'Loading…',
    statusPending: 'Listing received: we check it before publishing it.',
    statusPublished: 'Listing checked. It will be shown in the Partners section.',
    statusHidden: 'This listing has been hidden. Contact us if you think this is a mistake.',
    saved: 'Thank you, it is saved. We check the listing before publishing it.',
    removed: 'Your listing has been removed.',
    invalid: 'Check the name and the type of the business.',
    invalidContact: 'The WhatsApp number or the website does not look valid.',
    needContact: 'Give a WhatsApp number or a website.',
    needConsent: 'Tick the box to allow publication.',
    expired: 'Your sign-in has expired. Please sign in again.',
    failed: 'That did not work. Please try again in a moment.',
  },
} as const;

const fieldDesign =
  'min-h-12 w-full rounded-xl border border-[#CFC8BA] bg-white px-4 text-base text-charcoal outline-none transition placeholder:text-[#7A746A] focus:border-charcoal';

const field =
  'mt-1.5 w-full rounded-2xl border border-sand-200 bg-white px-4 py-2.5 text-[15px] text-charcoal outline-none transition placeholder:text-charcoal-300 focus:border-charcoal';

interface Entry {
  status: 'published' | 'pending' | 'hidden';
  type: string;
  name: string;
  placeId: string;
  photoPath: string;
  photoUrl: string;
  description: string;
  whatsapp: string;
  website: string;
}

const EMPTY: Entry = {
  status: 'pending',
  type: '',
  name: '',
  placeId: '',
  photoPath: '',
  photoUrl: '',
  description: '',
  whatsapp: '',
  website: '',
};

/** The listing of a partner account (hotel, guesthouse, car rental, restaurant): create, change or remove it. */
export default function PartnerForm({
  accessToken,
  onExpired,
  view = 'fiche',
}: {
  accessToken: string;
  onExpired: () => void;
  /** The listing form, or the photo page: both edit the same listing and show the same preview. */
  view?: 'fiche' | 'photos';
}) {
  const { locale, catalog } = useLocale();
  const c = COPY[locale];
  const [entry, setEntry] = useState<Entry>(EMPTY);
  const [exists, setExists] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'ready' | 'saving' | 'uploading'>('ready');
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [savedAt, setSavedAt] = useState('');
  const file = useRef<HTMLInputElement>(null);

  const call = (body: Record<string, unknown>) =>
    fetch('/api/partner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, ...body }),
    });

  useEffect(() => {
    let cancelled = false;
    call({ action: 'get' })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) return onExpired();
        if (res.ok) {
          setEntry((await res.json()) as Entry);
          setExists(true);
          setConsent(true);
        } else if (res.status !== 404) setMessage({ ok: false, text: c.failed });
        setLoaded(true);
      })
      .catch(() => !cancelled && (setMessage({ ok: false, text: c.failed }), setLoaded(true)));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (patch: Partial<Entry>) => setEntry((e) => ({ ...e, ...patch }));

  const pick = async (f: File | undefined) => {
    if (!f) return;
    setState('uploading');
    setMessage(null);
    try {
      const blob = await resizeImage(f, 1200, 600_000);
      const body = new FormData();
      body.set('accessToken', accessToken);
      body.set('photo', new File([blob], 'photo.jpg', { type: 'image/jpeg' }));
      const res = await fetch('/api/pro-photo', { method: 'POST', body });
      if (res.status === 401) return onExpired();
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { path: string };
      set({ photoPath: data.path, photoUrl: URL.createObjectURL(blob) });
    } catch {
      setMessage({ ok: false, text: c.photoError });
    }
    setState('ready');
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return setMessage({ ok: false, text: c.needConsent });
    setState('saving');
    setMessage(null);
    try {
      const res = await call({ action: 'save', ...entry, consent });
      if (res.status === 401) return onExpired();
      if (res.ok) {
        setExists(true);
        set({ status: 'pending' });
        setSavedAt(
          new Date().toLocaleTimeString(locale === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }),
        );
        return setMessage({ ok: true, text: c.saved });
      }
      const code = ((await res.json().catch(() => ({}))) as { error?: string }).error;
      setMessage({
        ok: false,
        text:
          code === 'invalid'
            ? c.invalid
            : code === 'invalid_contact'
              ? c.invalidContact
              : code === 'need_contact'
                ? c.needContact
                : code === 'consent'
                  ? c.needConsent
                  : c.failed,
      });
    } catch {
      setMessage({ ok: false, text: c.failed });
    } finally {
      setState('ready');
    }
  };

  const remove = async () => {
    setState('saving');
    const res = await call({ action: 'remove' }).catch(() => null);
    setState('ready');
    setConfirm(false);
    if (res?.ok) {
      setEntry(EMPTY);
      setExists(false);
      setConsent(false);
      return setMessage({ ok: true, text: c.removed });
    }
    setMessage({ ok: false, text: c.failed });
  };

  if (!loaded) return <p className="text-sm text-charcoal-500">{c.loading}</p>;

  const typeLabel = PARTNER_TYPES.find((t) => t.id === entry.type)?.[locale] ?? '';
  const placeOf = entry.placeId ? catalog.placeById[entry.placeId] : undefined;

  // How complete the listing is, and the next thing to do.
  const todo: { done: boolean; next: string }[] = [
    { done: !!entry.type, next: c.nextType },
    { done: entry.name.trim().length >= 2, next: c.nextName },
    { done: !!entry.placeId, next: c.nextPlace },
    { done: !!entry.photoUrl || !!entry.photoPath, next: c.nextPhoto },
    { done: entry.description.trim().length >= 20, next: c.nextDescription },
    { done: !!(entry.whatsapp.trim() || entry.website.trim()), next: c.nextContact },
  ];
  const percent = Math.round((todo.filter((t) => t.done).length / todo.length) * 100);
  const next = todo.find((t) => !t.done);
  const badge =
    exists && entry.status === 'published'
      ? { text: c.badgePublished, dot: 'bg-[#2E7D4F]', box: 'bg-[#DDEFE0] text-[#1E5B2C]' }
      : exists
        ? { text: c.badgeReview, dot: 'bg-[#B7791F]', box: 'bg-[#FBEBC9] text-[#6B4A06]' }
        : { text: c.badgeDraft, dot: 'bg-[#B7791F]', box: 'bg-[#FBEBC9] text-[#6B4A06]' };
  const status = exists
    ? entry.status === 'published'
      ? c.statusPublished
      : entry.status === 'hidden'
        ? c.statusHidden
        : c.statusPending
    : '';
  const pill = (on: boolean) =>
    `flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border px-4 text-sm transition ${
      on
        ? 'border-[1.5px] border-terracotta-700 bg-[#FBEDE7] font-semibold text-terracotta-800'
        : 'border-[#CFC8BA] bg-white font-medium text-charcoal hover:border-charcoal'
    }`;

  return (
    <form onSubmit={save} noValidate className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-sand-200 bg-white p-6">
        <div className="flex min-w-[260px] flex-[1_1_300px] flex-col gap-2.5">
          <span
            className={`inline-flex items-center gap-2 self-start rounded-pill px-3 py-1.5 text-[13px] font-semibold ${badge.box}`}
          >
            <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
            {badge.text}
          </span>
          <p className="font-serif text-[30px] leading-[1.15]">{c.complete(percent)}</p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label={c.completeLabel}
            className="h-2 overflow-hidden rounded-full bg-sand-200"
          >
            <div className="h-full bg-terracotta-700 transition-[width]" style={{ width: `${percent}%` }} />
          </div>
          <p className="text-sm text-[#5F5A52]">{status || (next ? c.nextStep(next.next) : c.nextReady)}</p>
        </div>
        {next && next.next === c.nextPhoto && view === 'fiche' && (
          <a
            href="#photos"
            className="inline-flex min-h-12 items-center rounded-pill bg-terracotta-700 px-6 text-[15px] font-semibold text-white transition hover:bg-charcoal"
          >
            {c.addPhotos}
          </a>
        )}
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[3_1_420px] flex-col gap-5 rounded-[20px] border border-sand-200 bg-white p-7">
          <div className={view === 'photos' ? 'flex flex-col gap-4' : 'hidden'}>
            <p className="font-serif text-xl">{c.photoTitle}</p>
            <p className="text-sm text-charcoal-700">{c.photoLead}</p>
            <div className="overflow-hidden rounded-2xl border border-sand-200 bg-sand-50">
              <div className="grid aspect-[4/3] place-items-center text-sm text-charcoal-500">
                {entry.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={entry.photoUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  c.previewPhoto
                )}
              </div>
            </div>
            <div>
              <button
                type="button"
                disabled={state === 'uploading'}
                onClick={() => file.current?.click()}
                className="min-h-11 rounded-pill bg-charcoal px-5 text-sm font-medium text-cream transition hover:bg-terracotta-700 disabled:opacity-60"
              >
                {state === 'uploading' ? c.uploading : entry.photoUrl ? c.change : c.choose}
              </button>
              <input
                ref={file}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/heic"
                className="sr-only"
                onChange={(e) => {
                  void pick(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#5F5A52]">
              {c.photoTips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className={view === 'photos' ? 'hidden' : 'flex flex-col gap-5'}>
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-2.5 text-sm font-semibold">{c.type}</legend>
              <div className="flex flex-wrap gap-2.5">
                {PARTNER_TYPES.map((t) => (
                  <label key={t.id} className={pill(entry.type === t.id)}>
                    <input
                      type="radio"
                      name="partner-type"
                      checked={entry.type === t.id}
                      onChange={() => set({ type: t.id })}
                      className="sr-only"
                    />
                    {entry.type === t.id && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M4 12.5l5 5L20 6.5" />
                      </svg>
                    )}
                    {t[locale]}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor="partner-name" className="text-sm font-semibold">
                {c.name}
              </label>
              <input
                id="partner-name"
                value={entry.name}
                onChange={(e) => set({ name: e.target.value })}
                maxLength={80}
                placeholder={c.namePlaceholder}
                className={fieldDesign}
              />
            </div>

            <PlaceSearch
              id="partner-place"
              label={c.place}
              hint={c.placeHint}
              placeholder={c.placeSearch}
              none={c.placeNoMatch}
              clear={c.placeClear}
              value={entry.placeId}
              onChange={(placeId) => set({ placeId })}
              className={fieldDesign}
            />

            <div className="flex flex-col gap-2">
              <label htmlFor="partner-description" className="text-sm font-semibold">
                {c.description}
              </label>
              <textarea
                id="partner-description"
                value={entry.description}
                onChange={(e) => set({ description: e.target.value })}
                maxLength={PARTNER_DESCRIPTION_MAX}
                placeholder={c.descriptionHint}
                className="min-h-[110px] w-full resize-y rounded-xl border border-[#CFC8BA] bg-white px-4 py-3.5 text-base leading-normal text-charcoal outline-none transition placeholder:text-[#7A746A] focus:border-charcoal"
              />
              <span className="text-right text-[13px] text-[#5F5A52]">
                {c.counter(entry.description.length, PARTNER_DESCRIPTION_MAX)}
              </span>
            </div>

            <div className="flex flex-col gap-3 rounded-[14px] bg-[#F6F2E8] p-[18px]">
              <p className="text-sm font-semibold">
                {c.contact} <span className="font-normal text-[#5F5A52]">{c.contactRule}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <input
                  value={entry.whatsapp}
                  onChange={(e) => set({ whatsapp: e.target.value })}
                  inputMode="tel"
                  maxLength={30}
                  aria-label={c.whatsapp}
                  placeholder={c.whatsappPlaceholder}
                  className={`${fieldDesign} min-w-[180px] flex-1`}
                />
                <input
                  value={entry.website}
                  onChange={(e) => set({ website: e.target.value })}
                  inputMode="url"
                  maxLength={200}
                  aria-label={c.website}
                  placeholder={c.websitePlaceholder}
                  className={`${fieldDesign} min-w-[180px] flex-1`}
                />
              </div>
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm leading-normal">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-px h-5 w-5 shrink-0 accent-terracotta-700"
            />
            {c.consent}
          </label>
          {message && (
            <p role="alert" className={`text-sm ${message.ok ? 'text-charcoal-700' : 'text-terracotta-700'}`}>
              {message.text}
            </p>
          )}
        </div>

        <aside aria-label={c.preview} className="flex min-w-0 flex-[2_1_280px] flex-col gap-3.5 lg:sticky lg:top-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F5A52]">{c.preview}</p>
          <div className="overflow-hidden rounded-[20px] border border-sand-200 bg-white shadow-soft">
            <div className="grid aspect-[4/3] place-items-center bg-[#E7E2D8] text-[13px] text-[#5F5A52]">
              {entry.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={entry.photoUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                c.previewPhoto
              )}
            </div>
            <div className="flex flex-col gap-2 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta-700">
                {[typeLabel, placeOf?.region].filter(Boolean).join(' · ') || '\u00a0'}
              </p>
              <p className="font-serif text-2xl leading-[1.15]">{entry.name || c.previewName}</p>
              <p className="text-sm leading-normal text-[#5F5A52]">{entry.description || c.previewText}</p>
              <span className="mt-1.5 flex min-h-[46px] items-center justify-center rounded-pill bg-charcoal text-sm font-semibold text-cream">
                {c.previewCta}
              </span>
            </div>
          </div>
        </aside>
      </div>

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 bg-white px-5 py-3.5 sm:-mx-10 sm:px-10">
        <p className="text-sm text-[#5F5A52]" aria-live="polite">
          {savedAt ? c.savedAt(savedAt) : c.leadNew}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {exists &&
            (confirm ? (
              <span className="inline-flex gap-3 text-sm">
                <button type="button" onClick={remove} className="text-terracotta-700 underline underline-offset-4">
                  {c.confirmRemove}
                </button>
                <button type="button" onClick={() => setConfirm(false)} className="text-[#5F5A52]">
                  {c.cancel}
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirm(true)}
                className="text-sm text-[#5F5A52] underline decoration-sand-300 underline-offset-4 hover:text-charcoal"
              >
                {c.remove}
              </button>
            ))}
          <button
            type="submit"
            disabled={state !== 'ready'}
            className="min-h-[46px] rounded-pill bg-terracotta-700 px-[22px] text-sm font-semibold text-white transition hover:bg-charcoal disabled:opacity-60"
          >
            {state === 'saving' ? c.sending : exists ? c.saveExisting : c.save}
          </button>
        </div>
      </div>
    </form>
  );
}
