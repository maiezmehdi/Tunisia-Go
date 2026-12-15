'use client';

import { useRef, useState } from 'react';

import ProProfileFields, { type ProProfile } from '@/components/ProProfileFields';
import { PRO_ACTIVITIES, PRO_LANGUAGES } from '@/lib/pros';
import ProSteps, { PRO_STEP_LABELS } from '@/components/ProSteps';

import { BIO_MAX, EXPERIENCE_MAX } from '@/lib/pros';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const COPY = {
  fr: {
    status: 'Votre statut',
    guide: 'Guide indépendant',
    agency: 'Agence',
    name: { guide: 'Votre nom', agency: 'Nom de l’agence' },
    whatsapp: 'Numéro WhatsApp',
    whatsappHint: 'Avec l’indicatif du pays, par exemple +216 …',
    card: 'Numéro de carte professionnelle de guide',
    cardHint:
      'Facultatif. Avec la carte, votre fiche est publiée tout de suite. Sans carte, nous la vérifions d’abord à la main.',
    socials: 'Réseaux sociaux ou site',
    socialsHint: 'Instagram, Facebook ou site web. Nous vérifions la fiche avant de la publier.',
    consent:
      'J’accepte que mon nom et mon numéro WhatsApp soient affichés publiquement sur Tunisia Go, pour que les voyageurs puissent me contacter.',
    next: 'Continuer',
    title2: 'Parlez-nous de vous.',
    lead2: 'Les voyageurs vous écriront directement sur WhatsApp.',
    title3: 'Votre profil.',
    lead3: 'Ce que les voyageurs liront sur votre fiche.',
    title4: 'Dernière étape.',
    lead4: 'Relisez, puis envoyez votre fiche.',
    eyebrow: 'Créer ma fiche · environ 2 minutes',
    cardBadge: 'Avec votre carte : publication immédiate',
    cardLabel: 'Numéro de carte professionnelle de guide',
    optional: '(facultatif)',
    cardNoCard: 'Sans carte, pas de problème : nous vérifions votre fiche à la main, sous 48 h.',
    nameAgencyNote: '(pour une agence : « Nom de l’agence »)',
    previewTitle: 'Ce que verront les voyageurs',
    previewName: '[Votre nom]',
    previewBio: '[Votre présentation apparaîtra ici.]',
    previewCta: 'Écrire sur WhatsApp',
    whyTitle: 'Pourquoi remplir votre fiche ?',
    whyText:
      'Les voyageurs préparent leur road trip sur Tunisia Go, puis contactent directement les guides et agences listés, sans commission.',
    back: 'Retour',
    send: 'Envoyer',
    sending: 'Envoi…',
    changeHint: 'Vous pourrez modifier ou retirer votre fiche à tout moment en vous connectant à votre compte.',
    exists: 'Ce numéro ou ce compte est déjà inscrit.',
    expired: 'Votre connexion a expiré. Reconnectez-vous.',
    published: 'Merci, votre fiche est publiée. Elle apparaît comme « carte déclarée ».',
    pending: 'Merci, c’est reçu. Nous vérifions votre fiche avant de la publier.',
    seeList: 'Voir les guides et agences',
    invalid: 'Vérifiez votre nom et votre numéro WhatsApp (avec l’indicatif du pays).',
    invalidCard: 'Ce numéro de carte ne semble pas valide. Corrigez-le ou laissez le champ vide.',
    invalidSocial: 'Un de vos liens de réseaux ne semble pas valide. Collez l’adresse de votre page ou votre @nom.',
    needSocials: 'Indiquez au moins un réseau social ou un site.',
    needConsent: 'Cochez la case pour autoriser l’affichage.',
    tooMany: 'Trop d’envois pour le moment. Réessayez plus tard.',
    failed: 'L’envoi n’a pas abouti. Réessayez dans un instant.',
  },
  en: {
    status: 'Your status',
    guide: 'Independent guide',
    agency: 'Agency',
    name: { guide: 'Your name', agency: 'Agency name' },
    whatsapp: 'WhatsApp number',
    whatsappHint: 'With the country code, for example +216 …',
    card: 'Professional guide card number',
    cardHint: 'Optional. With the card, your listing is published right away. Without it, we check it by hand first.',
    socials: 'Social networks or website',
    socialsHint: 'Instagram, Facebook or a website. We check the listing before publishing it.',
    consent: 'I agree that my name and WhatsApp number are shown publicly on Tunisia Go, so travellers can contact me.',
    next: 'Continue',
    title2: 'Tell us about you.',
    lead2: 'Travellers will write to you directly on WhatsApp.',
    title3: 'Your profile.',
    lead3: 'What travellers will read on your listing.',
    title4: 'Last step.',
    lead4: 'Check it, then send your listing.',
    eyebrow: 'Create my listing · about 2 minutes',
    cardBadge: 'With your card: published right away',
    cardLabel: 'Professional guide card number',
    optional: '(optional)',
    cardNoCard: 'No card? No problem: we check your listing by hand, within 48 h.',
    nameAgencyNote: '(for an agency: “Agency name”)',
    previewTitle: 'What travellers will see',
    previewName: '[Your name]',
    previewBio: '[Your introduction will appear here.]',
    previewCta: 'Write on WhatsApp',
    whyTitle: 'Why fill in your listing?',
    whyText:
      'Travellers plan their road trip on Tunisia Go, then contact the listed guides and agencies directly, with no commission.',
    back: 'Back',
    send: 'Send',
    sending: 'Sending…',
    changeHint: 'You can change or remove your listing at any time by signing in to your account.',
    exists: 'This number or this account is already registered.',
    expired: 'Your sign-in has expired. Please sign in again.',
    published: 'Thank you, your listing is published. It appears as “card declared”.',
    pending: 'Thank you, we have it. We check your listing before publishing it.',
    seeList: 'See guides and agencies',
    invalid: 'Check your name and your WhatsApp number (with the country code).',
    invalidCard: 'This card number does not look valid. Correct it or leave the field empty.',
    invalidSocial: 'One of your network links does not look valid. Paste your page address or your @name.',
    needSocials: 'Give at least one social network or website.',
    needConsent: 'Tick the box to allow the listing to be shown.',
    tooMany: 'Too many submissions for now. Please try again later.',
    failed: 'Sending did not work. Please try again in a moment.',
  },
} as const;

/** Steps 2 to 4 of the sign-up (the account is step 1): status and contact, profile, then consent and send. */
export default function ProSignup({ accessToken, onExpired }: { accessToken: string; onExpired: () => void }) {
  const { locale, catalog } = useLocale();
  const c = COPY[locale];
  const openedAt = useRef(Date.now());
  const [kind, setKind] = useState<'guide' | 'agency'>('guide');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [card, setCard] = useState('');
  const [socials, setSocials] = useState('');
  const [consent, setConsent] = useState(false);
  const [profile, setProfile] = useState<ProProfile>({
    bio: '',
    experience: '',
    languages: [],
    activities: [],
    priceNote: '',
    placeId: '',
    facebook: '',
    instagram: '',
    tiktok: '',
    photoPath: '',
    photoUrl: '',
  });
  const [state, setState] = useState<'idle' | 'sending' | 'published' | 'pending' | 'change' | 'error'>('idle');
  const [error, setError] = useState('');
  const [step, setStep] = useState<2 | 3 | 4>(2);
  const [stepError, setStepError] = useState('');

  // The +216 prefix is shown next to the field: a number typed with its own + code is kept as it is.
  const fullWhatsapp = /^\s*\+/.test(whatsapp) || !whatsapp.trim() ? whatsapp : `+216 ${whatsapp.trim()}`;

  const fail = (message: string) => {
    setState('error');
    setError(message);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return fail(c.needConsent);
    setState('sending');
    try {
      const res = await fetch('/api/pro-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind,
          name,
          whatsapp: fullWhatsapp,
          bio: profile.bio,
          experience: profile.experience,
          languages: profile.languages,
          activities: profile.activities,
          priceNote: profile.priceNote,
          placeId: profile.placeId,
          facebook: profile.facebook,
          instagram: profile.instagram,
          tiktok: profile.tiktok,
          photoPath: profile.photoPath,
          card: kind === 'guide' ? card : '',
          socials: kind === 'agency' ? socials : '',
          consent,
          accessToken,
          elapsed: Date.now() - openedAt.current,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { status?: string };
        return setState(data.status === 'published' ? 'published' : 'pending');
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.status === 401) {
        onExpired();
        return fail(c.expired);
      }
      if (res.status === 429) return fail(c.tooMany);
      if (data.error === 'invalid_card') return fail(c.invalidCard);
      if (data.error === 'invalid_social') return fail(c.invalidSocial);
      if (data.error === 'exists') return fail(c.exists);
      if (data.error === 'invalid')
        return fail(kind === 'agency' && socials.trim().length < 3 ? c.needSocials : c.invalid);
      fail(c.failed);
    } catch {
      fail(c.failed);
    }
  };

  if (state === 'published' || state === 'pending') {
    return (
      <div role="status">
        <p className="text-[15px] leading-relaxed text-charcoal">{state === 'published' ? c.published : c.pending}</p>
        <a
          href={locale === 'fr' ? '/guides' : '/en/guides'}
          className="mt-4 inline-block text-sm text-charcoal underline decoration-sand-300 underline-offset-4 hover:decoration-charcoal"
        >
          {c.seeList}
        </a>
      </div>
    );
  }

  const goNext = () => {
    if (step === 2) {
      if (name.trim().length < 2 || fullWhatsapp.replace(/\D/g, '').length < 8) return setStepError(c.invalid);
      if (kind === 'agency' && socials.trim().length < 3) return setStepError(c.needSocials);
    }
    setStepError('');
    setStep((step + 1) as 3 | 4);
  };
  const goBack = () => {
    setStepError('');
    setState('idle');
    setStep((step - 1) as 2 | 3);
  };

  const input =
    'min-h-12 w-full rounded-xl border border-[#CFC8BA] bg-white px-4 text-base text-charcoal outline-none transition placeholder:text-[#7A746A] focus:border-charcoal';
  const btnBack =
    'min-h-12 rounded-pill border border-[#CFC8BA] bg-white px-5 text-[15px] font-medium text-charcoal transition hover:border-charcoal';
  const btnNext =
    'min-h-12 rounded-pill bg-terracotta-700 px-7 text-[15px] font-semibold text-white transition hover:bg-charcoal disabled:opacity-60';
  const placeOf = profile.placeId ? catalog.placeById[profile.placeId] : undefined;
  const langs = profile.languages.map((id) => PRO_LANGUAGES.find((l) => l.id === id)?.[locale]).filter(Boolean);
  const acts = profile.activities.map((id) => PRO_ACTIVITIES.find((a) => a.id === id)?.[locale]).filter(Boolean);
  const chips = [...langs, ...acts].slice(0, 6);
  const titles = { 2: [c.title2, c.lead2], 3: [c.title3, c.lead3], 4: [c.title4, c.lead4] } as const;

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-8">
      <div className="flex flex-col gap-3.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-700">{c.eyebrow}</p>
        <ProSteps steps={PRO_STEP_LABELS[locale]} current={step} />
      </div>

      <div className="flex flex-wrap items-start gap-8">
        <div className="flex min-w-0 flex-[3_1_440px] flex-col gap-6 rounded-[20px] border border-sand-200 bg-white p-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="font-serif text-[34px] font-normal leading-[1.1]">{titles[step][0]}</h2>
            <p className="text-[15px] leading-normal text-[#5F5A52]">{titles[step][1]}</p>
          </div>

          {step === 2 && (
            <>
              <fieldset className="flex flex-col gap-2.5">
                <legend className="mb-2.5 text-sm font-semibold">{c.status}</legend>
                <div className="flex flex-wrap gap-3">
                  {(['guide', 'agency'] as const).map((k) => (
                    <label
                      key={k}
                      className={`flex min-h-16 flex-[1_1_180px] cursor-pointer items-center gap-3 rounded-[14px] px-[18px] text-[15px] transition ${
                        kind === k
                          ? 'border-[1.5px] border-terracotta-700 bg-[#FBEDE7] font-semibold'
                          : 'border border-[#CFC8BA] bg-white font-medium hover:border-charcoal'
                      }`}
                    >
                      <input
                        type="radio"
                        name="kind"
                        value={k}
                        checked={kind === k}
                        onChange={() => setKind(k)}
                        className="sr-only"
                      />
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={kind === k ? '#B04A30' : '#5F5A52'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {k === 'guide' ? (
                          <>
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
                          </>
                        ) : (
                          <>
                            <path d="M4 21V8l8-5 8 5v13" />
                            <path d="M9 21v-6h6v6" />
                          </>
                        )}
                      </svg>
                      {c[k]}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-2">
                <label htmlFor="pro-name" className="text-sm font-semibold">
                  {c.name[kind]}
                  {kind === 'guide' && <span className="font-normal text-[#5F5A52]"> {c.nameAgencyNote}</span>}
                </label>
                <input
                  id="pro-name"
                  className={input}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  placeholder={c.previewName}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="pro-wa" className="text-sm font-semibold">
                  {c.whatsapp}
                </label>
                <div className="flex gap-2.5">
                  <span className="flex min-h-12 shrink-0 items-center rounded-xl border border-[#CFC8BA] bg-white px-3.5 text-base">
                    +216
                  </span>
                  <input
                    id="pro-wa"
                    className={`${input} min-w-0 flex-1`}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    maxLength={30}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="20 123 456"
                    required
                  />
                </div>
                <span className="text-[13px] text-[#5F5A52]">{c.whatsappHint}</span>
              </div>

              {kind === 'guide' ? (
                <div className="flex flex-col gap-2.5 rounded-[14px] border border-sand-200 bg-[#F6F2E8] p-[18px]">
                  <span className="inline-flex items-center gap-2 self-start rounded-pill bg-[#DDEFE0] px-3 py-1.5 text-[13px] font-semibold text-[#1E5B2C]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                    {c.cardBadge}
                  </span>
                  <label htmlFor="pro-card" className="text-sm font-semibold">
                    {c.cardLabel} <span className="font-normal text-[#5F5A52]">{c.optional}</span>
                  </label>
                  <input
                    id="pro-card"
                    className={input}
                    value={card}
                    onChange={(e) => setCard(e.target.value)}
                    maxLength={40}
                    autoComplete="off"
                  />
                  <p className="text-[13px] leading-normal text-[#5F5A52]">{c.cardNoCard}</p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <label htmlFor="pro-socials" className="text-sm font-semibold">
                    {c.socials}
                  </label>
                  <input
                    id="pro-socials"
                    className={input}
                    value={socials}
                    onChange={(e) => setSocials(e.target.value)}
                    maxLength={200}
                    autoComplete="off"
                    required
                  />
                  <span className="text-[13px] text-[#5F5A52]">{c.socialsHint}</span>
                </div>
              )}
            </>
          )}

          {step === 3 && (
            <ProProfileFields
              accessToken={accessToken}
              value={profile}
              onChange={(patch) => setProfile((p) => ({ ...p, ...patch }))}
              onExpired={onExpired}
              bioMax={BIO_MAX}
              experienceMax={EXPERIENCE_MAX}
            />
          )}

          {step === 4 && (
            <>
              <label className="flex items-start gap-3 text-sm leading-normal text-charcoal">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-px h-5 w-5 shrink-0 accent-terracotta-700"
                />
                {c.consent}
              </label>
              <p className="text-[13px] leading-normal text-[#5F5A52]">{c.changeHint}</p>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3.5 pt-1.5">
            {step > 2 ? (
              <button type="button" onClick={goBack} className={btnBack}>
                {c.back}
              </button>
            ) : (
              <span />
            )}
            {step < 4 ? (
              <button type="button" onClick={goNext} className={btnNext}>
                {c.next}
              </button>
            ) : (
              <button type="submit" disabled={state === 'sending'} className={btnNext}>
                {state === 'sending' ? c.sending : c.send}
              </button>
            )}
          </div>
          {(stepError || state === 'error') && (
            <p role="alert" className="text-sm text-terracotta-700">
              {stepError || error}
            </p>
          )}
        </div>

        <aside aria-label={c.previewTitle} className="flex min-w-0 flex-[2_1_300px] flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F5A52]">{c.previewTitle}</p>
          <div className="flex flex-col gap-3.5 rounded-[20px] border border-sand-200 bg-white p-[22px] shadow-soft">
            <div className="flex items-center gap-3.5">
              <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#E7E2D8] text-[11px] text-[#5F5A52]">
                {profile.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photoUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  'Photo'
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate font-serif text-[22px] leading-[1.15]">{name.trim() || c.previewName}</p>
                <p className="text-[13px] text-[#5F5A52]">{[c[kind], placeOf?.region].filter(Boolean).join(' · ')}</p>
              </div>
            </div>
            <p className="line-clamp-4 text-sm leading-normal text-[#5F5A52]">{profile.bio.trim() || c.previewBio}</p>
            {chips.length > 0 && (
              <div className="flex flex-wrap gap-2 text-[13px]">
                {chips.map((chip) => (
                  <span key={chip} className="rounded-pill bg-[#F1EDE3] px-3 py-1.5">
                    {chip}
                  </span>
                ))}
              </div>
            )}
            <span className="flex min-h-[46px] items-center justify-center rounded-pill bg-charcoal text-sm font-semibold text-cream">
              {c.previewCta}
            </span>
          </div>
          <div className="rounded-2xl bg-charcoal px-5 py-[18px] text-sm leading-normal text-cream">
            <p className="mb-1.5 font-serif text-lg">{c.whyTitle}</p>
            <p className="text-[#D9D2C4]">{c.whyText}</p>
          </div>
        </aside>
      </div>
    </form>
  );
}
