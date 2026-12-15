'use client';

import { useEffect, useState } from 'react';

import AccountHeader from '@/components/account/AccountHeader';
import AuthScreen from '@/components/account/AuthScreen';
import AccountTypeChange from '@/components/AccountTypeChange';
import AccountShell, { type AccountSection } from '@/components/AccountShell';
import AccountSaved from '@/components/AccountSaved';
import AccountSettings from '@/components/AccountSettings';
import PartnerForm from '@/components/PartnerForm';
import ProEdit, { type Entry } from '@/components/ProEdit';
import ProSignup from '@/components/ProSignup';
import ProSteps from '@/components/ProSteps';
import { useFavorites } from '@/lib/favorites';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { accountHref, useProAuth, type ProAuthMode, type ProTokens } from '@/lib/proAuth';

const COPY = {
  fr: {
    titleIn: 'Se connecter',
    titleUp: 'Créer un compte',
    titleMe: 'Mon compte',
    greeting: 'Bonjour',
    navListing: 'Ma fiche',
    accountWord: 'Compte',
    modeSignup: 'Créer un compte',
    modeLogin: 'Se connecter',
    welcome: 'Bienvenue à bord.',
    welcomeLead: 'Gratuit, en moins d’une minute.',
    welcomeBack: 'Content de vous revoir.',
    welcomeBackLead: 'Connectez-vous pour retrouver votre voyage.',
    proWelcome: 'Votre compte professionnel.',
    proWelcomeLead: 'Présentez-vous aux voyageurs : ils vous écrivent directement.',
    emailPlaceholder: 'vous@exemple.com',
    proPrompt: 'Vous êtes guide, agence ou hôtel ?',
    proAccount: 'Compte professionnel',
    travelerPrompt: 'Vous voyagez en Tunisie ?',
    travelerAccount: 'Compte voyageur',
    legalBefore: 'En continuant, vous acceptez les ',
    terms: 'conditions d’utilisation',
    legalAnd: ' et la ',
    privacy: 'politique de confidentialité',
    legalMiddle: '. Vous pouvez déjà ',
    exploreNoAccount: 'explorer la carte sans compte',
    who: 'Vous êtes',
    traveler: 'Voyageur',
    travelerHint: 'Je prépare un voyage en Tunisie.',
    pro: 'Guide ou agence',
    proHint: 'Je veux présenter ma fiche aux voyageurs.',
    partner: 'Partenaire',
    partnerHint: 'Hôtel, maison d’hôtes, location de voiture ou restaurant.',
    partnerLabel: 'Partenaire',
    partnerTitle: 'Mon établissement',
    email: 'Votre adresse e-mail',
    password: 'Mot de passe',
    passwordHint: '8 caractères au moins.',
    forgot: 'Mot de passe oublié ?',
    forgotTitle: 'Réinitialiser le mot de passe',
    forgotLead: 'Indiquez votre adresse e-mail : nous vous envoyons un lien pour choisir un nouveau mot de passe.',
    forgotSend: 'Envoyer le lien',
    forgotSent:
      'Si un compte existe avec cette adresse, un e-mail vient de partir. Pensez à regarder les courriers indésirables.',
    sentTitle: 'Vérifiez votre boîte mail',
    sentBody:
      'Si un compte existe avec {email}, nous venons d’y envoyer un e-mail contenant un lien pour choisir un nouveau mot de passe.',
    sentNote: 'Le lien ne peut servir qu’une fois et reste valable peu de temps.',
    sentHelp: 'Rien reçu ? Regardez les courriers indésirables, puis renvoyez le lien.',
    sentAgain: 'Renvoyer le lien',
    sentResent: 'Le lien a été renvoyé.',
    newLead: 'Lien vérifié. Choisissez maintenant un nouveau mot de passe pour votre compte.',
    doneTitle: 'Mot de passe modifié',
    backToLogin: 'Retour à la connexion',
    newTitle: 'Choisir un nouveau mot de passe',
    newSave: 'Enregistrer et me connecter',
    newDone:
      'Votre nouveau mot de passe est enregistré et vous êtes connecté. Utilisez-le à votre prochaine connexion.',
    newExpired: 'Ce lien n’est plus valable. Demandez-en un nouveau avec « Mot de passe oublié ? ».',
    continueUp: 'Créer mon compte',
    continueProPrefix: 'Continuer',
    submitLogin: 'Me connecter',
    sending: 'Un instant…',
    badEmail: 'Cette adresse e-mail ne semble pas valide.',
    weak: 'Le mot de passe doit avoir au moins 8 caractères.',
    exists: 'Un compte existe déjà avec cet e-mail. Utilisez « J’ai déjà un compte ».',
    wrong: 'E-mail ou mot de passe incorrect.',
    tooMany: 'Trop d’essais. Réessayez dans une heure.',
    failed: 'Cela n’a pas abouti. Réessayez dans un instant.',
    off: 'La connexion n’est pas encore disponible. Réessayez plus tard.',
    facebook: 'Continuer avec Facebook',
    facebookFailed: 'La connexion avec Facebook n’a pas abouti. Réessayez ou utilisez votre e-mail.',
    or: 'ou',
    loading: 'Chargement…',
    emailLabel: 'Adresse e-mail',
    typeLabel: 'Type de compte',
    travelerLabel: 'Voyageur',
    proLabel: 'Guide ou agence',
    listingTitle: 'Ma fiche',
    loadFailed: 'Impossible de charger votre fiche. Réessayez dans un instant.',
    createLead: 'Votre compte est créé. Remplissez votre fiche pour apparaître sur le site.',
    signOut: 'Se déconnecter',
    delete: 'Supprimer mon compte',
    deleteTraveler: 'Votre compte sera supprimé définitivement.',
    deletePro: 'Votre compte et votre fiche seront supprimés définitivement.',
    deletePartner: 'Votre compte et la fiche de votre établissement seront supprimés définitivement.',
    deleteConfirm: 'Oui, supprimer',
    cancel: 'Annuler',
    deleteFailed: 'La suppression n’a pas abouti. Réessayez dans un instant.',
    stepLabels: ['Compte', 'Vos infos', 'Votre profil', 'Publier'],
    menuLabel: 'Menu du compte',
    closeLabel: 'Fermer le menu',
    navFavorites: 'Mes favoris',
    navTrip: 'Mon voyage',
    navSettings: 'Réglages',
    navPhotos: 'Photos',
  },
  en: {
    titleIn: 'Sign in',
    titleUp: 'Create an account',
    titleMe: 'My account',
    greeting: 'Hello',
    navListing: 'My listing',
    accountWord: 'Account:',
    modeSignup: 'Create an account',
    modeLogin: 'Sign in',
    welcome: 'Welcome aboard.',
    welcomeLead: 'Free, in under a minute.',
    welcomeBack: 'Good to see you again.',
    welcomeBackLead: 'Sign in to find your trip again.',
    proWelcome: 'Your professional account.',
    proWelcomeLead: 'Present yourself to travellers: they write to you directly.',
    emailPlaceholder: 'you@example.com',
    proPrompt: 'Are you a guide, agency or hotel?',
    proAccount: 'Professional account',
    travelerPrompt: 'Travelling in Tunisia?',
    travelerAccount: 'Traveller account',
    legalBefore: 'By continuing, you accept the ',
    terms: 'terms of use',
    legalAnd: ' and the ',
    privacy: 'privacy policy',
    legalMiddle: '. You can already ',
    exploreNoAccount: 'explore the map without an account',
    who: 'You are',
    traveler: 'Traveller',
    travelerHint: 'I am planning a trip to Tunisia.',
    pro: 'Guide or agency',
    proHint: 'I want to present my listing to travellers.',
    partner: 'Partner',
    partnerHint: 'Hotel, guesthouse, car rental or restaurant.',
    partnerLabel: 'Partner',
    partnerTitle: 'My business',
    email: 'Your e-mail address',
    password: 'Password',
    passwordHint: 'At least 8 characters.',
    forgot: 'Forgot your password?',
    forgotTitle: 'Reset your password',
    forgotLead: 'Enter your e-mail address and we will send you a link to choose a new password.',
    forgotSend: 'Send the link',
    forgotSent: 'If an account exists with this address, an e-mail is on its way. Check your spam folder too.',
    sentTitle: 'Check your inbox',
    sentBody: 'If an account exists with {email}, we have just sent an e-mail with a link to choose a new password.',
    sentNote: 'The link works only once and stays valid for a short time.',
    sentHelp: 'Nothing yet? Check your spam folder, then send the link again.',
    sentAgain: 'Send the link again',
    sentResent: 'The link has been sent again.',
    newLead: 'Link verified. Now choose a new password for your account.',
    doneTitle: 'Password changed',
    backToLogin: 'Back to sign in',
    newTitle: 'Choose a new password',
    newSave: 'Save and sign me in',
    newDone: 'Your new password is saved and you are signed in. Use it next time you sign in.',
    newExpired: 'This link is no longer valid. Ask for a new one with “Forgot your password?”.',
    continueUp: 'Create my account',
    continueProPrefix: 'Continue',
    submitLogin: 'Sign in',
    sending: 'One moment…',
    badEmail: 'This e-mail address does not look valid.',
    weak: 'The password must be at least 8 characters.',
    exists: 'An account already exists with this e-mail. Use “I already have an account”.',
    wrong: 'Wrong e-mail or password.',
    tooMany: 'Too many attempts. Please try again in an hour.',
    failed: 'That did not work. Please try again in a moment.',
    off: 'Sign-in is not available yet. Please try again later.',
    facebook: 'Continue with Facebook',
    facebookFailed: 'Facebook sign-in did not work. Try again or use your e-mail.',
    or: 'or',
    loading: 'Loading…',
    emailLabel: 'E-mail address',
    typeLabel: 'Account type',
    travelerLabel: 'Traveller',
    proLabel: 'Guide or agency',
    listingTitle: 'My listing',
    loadFailed: 'Could not load your listing. Please try again in a moment.',
    createLead: 'Your account is created. Fill in your listing to appear on the site.',
    signOut: 'Sign out',
    delete: 'Delete my account',
    deleteTraveler: 'Your account will be permanently deleted.',
    deletePro: 'Your account and your listing will be permanently deleted.',
    deletePartner: 'Your account and your business listing will be permanently deleted.',
    deleteConfirm: 'Yes, delete',
    cancel: 'Cancel',
    deleteFailed: 'Deleting did not work. Please try again in a moment.',
    stepLabels: ['Account', 'Your details', 'Your profile', 'Publish'],
    menuLabel: 'Account menu',
    closeLabel: 'Close the menu',
    navFavorites: 'My favourites',
    navTrip: 'My trip',
    navSettings: 'Settings',
    navPhotos: 'Photos',
  },
} as const;

/** "Continue with Facebook" stays hidden until NEXT_PUBLIC_FACEBOOK_LOGIN=on (Meta must approve the app first). */
const FACEBOOK_LOGIN = process.env.NEXT_PUBLIC_FACEBOOK_LOGIN === 'on';

const ICON = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;
const TripIcon = () => (
  <svg {...ICON}>
    <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
    <path d="M9 4v14M15 6v14" />
  </svg>
);
const HeartIcon = () => (
  <svg {...ICON}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);
const SettingsIcon = () => (
  <svg {...ICON}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2" />
  </svg>
);
const PhotoIcon = () => (
  <svg {...ICON}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="11" r="2" />
    <path d="M21 16l-5-5-8 8" />
  </svg>
);
const ListingIcon = () => (
  <svg {...ICON}>
    <path d="M4 21V8l8-5 8 5v13" />
    <path d="M9 21v-6h6v6" />
  </svg>
);

const input =
  'min-h-12 w-full rounded-xl border border-[#CFC8BA] bg-white px-4 text-base font-normal text-charcoal outline-none transition placeholder:text-[#7A746A] focus:border-charcoal';
const legalLink = 'text-terracotta-700 underline underline-offset-4 hover:text-terracotta-800';
const primary =
  'min-h-[50px] w-full rounded-xl bg-terracotta-700 px-5 text-[15px] font-semibold text-white transition hover:bg-charcoal disabled:opacity-60';

/** Sign in, create an account (traveller or guide/agency), and the signed-in account page. */
export default function AccountPage({ photo }: { photo?: string }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const prefix = locale === 'en' ? '/en' : '';
  const { tokens, account, setTokens, signOut } = useProAuth();
  const favorites = useFavorites();
  const [mode, setMode] = useState<ProAuthMode>('signup');
  const [kind, setKind] = useState<'traveler' | 'pro' | 'partner'>('traveler');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [sent, setSent] = useState(false);
  const [resent, setResent] = useState(false);
  const [recovery, setRecovery] = useState<ProTokens | null>(null);
  const [passwordSet, setPasswordSet] = useState(false);
  const [entry, setEntry] = useState<Entry | 'none' | 'error' | null>(null);

  const accessToken = tokens?.accessToken;
  const isPro = account?.kind === 'pro';
  useEffect(() => {
    if (!accessToken || !isPro) return setEntry(null);
    let cancelled = false;
    fetch('/api/pro-edit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, action: 'get' }),
    })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) return signOut();
        if (res.status === 404) return setEntry('none');
        if (!res.ok) return setEntry('error');
        setEntry((await res.json()) as Entry);
      })
      .catch(() => !cancelled && setEntry('error'));
    return () => {
      cancelled = true;
    };
    // Only reload the listing when the person changes, not each time the token is renewed.
  }, [accessToken ? accessToken.slice(-12) : null, isPro]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    // Back from Facebook (through Supabase): the session is in the address after #.
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = hash.get('access_token');
    const refreshToken = hash.get('refresh_token');
    if (accessToken && refreshToken) {
      window.history.replaceState(null, '', window.location.pathname);
      // Back from the "forgot password" e-mail: ask for the new password before opening the session.
      if (hash.get('type') === 'recovery') setRecovery({ accessToken, refreshToken });
      else setTokens({ accessToken, refreshToken });
    } else if (hash.get('error')) {
      window.history.replaceState(null, '', window.location.pathname);
      setError(hash.get('error_code') === 'otp_expired' ? COPY[locale].newExpired : COPY[locale].facebookFailed);
    }
    if (new URLSearchParams(window.location.search).get('auth') === 'off') setError(COPY[locale].off);
    const q = new URLSearchParams(window.location.search);
    if (q.get('mode') === 'login') setMode('login');
    const k = q.get('kind');
    if (k === 'pro' || k === 'partner') setKind(k);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/pro-auth/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, email, password, kind }),
      });
      if (res.ok) {
        setPassword('');
        const session = (await res.json()) as ProTokens;
        return setTokens(session);
      }
      const code = ((await res.json().catch(() => ({}))) as { error?: string }).error;
      setError(
        code === 'invalid'
          ? c.badEmail
          : code === 'weak'
            ? c.weak
            : code === 'exists'
              ? c.exists
              : code === 'wrong'
                ? c.wrong
                : res.status === 429
                  ? c.tooMany
                  : res.status === 503
                    ? c.off
                    : c.failed,
      );
    } catch {
      setError(c.failed);
    } finally {
      setBusy(false);
    }
  };

  const sendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    return requestLink(false);
  };

  const requestLink = async (again: boolean) => {
    setBusy(true);
    setError('');
    setResent(false);
    try {
      const res = await fetch('/api/pro-auth/recover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang: locale }),
      });
      if (res.ok) return again ? setResent(true) : setSent(true);
      setError(
        res.status === 400 ? c.badEmail : res.status === 429 ? c.tooMany : res.status === 503 ? c.off : c.failed,
      );
    } catch {
      setError(c.failed);
    } finally {
      setBusy(false);
    }
  };

  const saveNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recovery) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken: recovery.accessToken, action: 'recover-password', newPassword: password }),
      });
      if (res.ok) {
        setPassword('');
        setPasswordSet(true);
        window.scrollTo({ top: 0 });
        setRecovery(null);
        return setTokens(recovery);
      }
      const code = ((await res.json().catch(() => ({}))) as { error?: string }).error;
      setError(code === 'weak' ? c.weak : code === 'expired' || res.status === 401 ? c.newExpired : c.failed);
    } catch {
      setError(c.failed);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!tokens) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken: tokens.accessToken, action: 'delete' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      signOut();
      window.location.assign(locale === 'en' ? '/en' : '/');
    } catch {
      setError(c.deleteFailed);
      setBusy(false);
    }
  };

  const card = (inner: React.ReactNode) => (
    <AuthScreen photo={photo}>
      <div className="flex w-full max-w-[420px] flex-col gap-[22px] rounded-[20px] border border-sand-200 bg-white p-8 shadow-soft">
        {inner}
      </div>
    </AuthScreen>
  );

  if (recovery) {
    return card(
      <form onSubmit={saveNewPassword} className="space-y-4" noValidate>
        <h2 className="font-serif text-2xl">{c.newTitle}</h2>
        <p className="text-sm text-charcoal-500">{c.newLead}</p>
        <label className="block text-sm font-medium text-charcoal">
          {c.password}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            required
            className={input}
          />
          <span className="mt-1 block text-xs font-normal text-charcoal-500">{c.passwordHint}</span>
        </label>
        <button type="submit" disabled={busy} className={primary}>
          {busy ? c.sending : c.newSave}
        </button>
        {error && (
          <p role="alert" className="text-sm text-terracotta-700">
            {error}
          </p>
        )}
      </form>,
    );
  }

  if (tokens === undefined || (tokens && account === undefined)) {
    return <main className="grid min-h-dvh place-items-center bg-cream text-sm text-charcoal-500">{c.loading}</main>;
  }

  if (tokens && account) {
    const typeLabel = isPro ? c.proLabel : account.kind === 'partner' ? c.partnerLabel : c.travelerLabel;
    const settings = (
      <div className="space-y-6">
        {accessToken && <AccountTypeChange accessToken={accessToken} current={account.kind} />}
        {accessToken && <AccountSettings accessToken={accessToken} />}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={signOut}
            className="rounded-pill border border-sand-200 bg-white px-5 py-2.5 text-sm text-charcoal-700 transition hover:border-charcoal-300"
          >
            {c.signOut}
          </button>
        </div>
        <div className="border-t border-sand-200 pt-5 text-sm">
          {confirmDelete ? (
            <div className="space-y-3">
              <p className="text-charcoal-700">
                {isPro ? c.deletePro : account.kind === 'partner' ? c.deletePartner : c.deleteTraveler}
              </p>
              <div className="flex gap-3">
                <button type="button" onClick={remove} disabled={busy} className={primary}>
                  {busy ? c.sending : c.deleteConfirm}
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="text-charcoal-500 underline">
                  {c.cancel}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-charcoal-500 underline decoration-sand-300 underline-offset-4 hover:text-charcoal"
            >
              {c.delete}
            </button>
          )}
          {error && (
            <p role="alert" className="mt-3 text-terracotta-700">
              {error}
            </p>
          )}
        </div>
      </div>
    );

    // The menu depends on the account type: travellers keep favourites and their trip,
    // guides and agencies their listing, partners their business.
    const sections: AccountSection[] = [];
    if (account.kind === 'traveler') {
      sections.push(
        // "Mon voyage" is the heart of the account: it opens first.
        { id: 'voyage', label: c.navTrip, icon: <TripIcon />, content: <AccountSaved part="trip" /> },
        {
          id: 'favoris',
          label: c.navFavorites,
          icon: <HeartIcon />,
          badge: favorites.ids.length ? String(favorites.ids.length) : undefined,
          content: <AccountSaved part="favorites" />,
        },
      );
    }
    if (account.kind === 'partner' && accessToken) {
      // Both entries show the same form (one listing, one preview): only the part in view changes.
      const partnerSection = (view: 'fiche' | 'photos', title: string) => (
        <section aria-label={title} className="space-y-4">
          <h2 className="sr-only">{title}</h2>
          <PartnerForm accessToken={accessToken} onExpired={signOut} view={view} />
        </section>
      );
      sections.push(
        {
          id: 'etablissement',
          label: c.navListing,
          icon: <ListingIcon />,
          content: partnerSection('fiche', c.partnerTitle),
        },
        { id: 'photos', label: c.navPhotos, icon: <PhotoIcon />, content: partnerSection('photos', c.navPhotos) },
      );
    }
    if (isPro && accessToken) {
      sections.push({
        id: 'fiche',
        label: c.listingTitle,
        icon: <ListingIcon />,
        content: (
          <section aria-label={c.listingTitle} className="space-y-4">
            <h2 className="sr-only">{c.listingTitle}</h2>
            {entry === null && <p className="text-sm text-charcoal-500">{c.loading}</p>}
            {entry === 'error' && <p className="text-sm text-terracotta-700">{c.loadFailed}</p>}
            {entry === 'none' && (
              <>
                <p className="text-sm text-charcoal-500">{c.createLead}</p>
                <ProSignup accessToken={accessToken} onExpired={signOut} />
              </>
            )}
            {entry && typeof entry === 'object' && (
              <ProEdit accessToken={accessToken} entry={entry} onExpired={signOut} />
            )}
          </section>
        ),
      });
    }
    sections.push({ id: 'reglages', label: c.navSettings, icon: <SettingsIcon />, content: settings });

    return (
      <main className="min-h-dvh bg-cream text-charcoal">
        <AccountHeader email={account.email} />
        <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-10">
          {passwordSet && (
            <div
              role="status"
              className="mb-6 flex items-start gap-3 rounded-3xl border border-sand-200 bg-white px-5 py-4"
            >
              <span
                aria-hidden
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-charcoal text-cream"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-[15px] font-medium text-charcoal">{c.doneTitle}</p>
                <p className="mt-0.5 text-sm text-charcoal-500">{c.newDone}</p>
              </div>
            </div>
          )}
          <AccountShell
            email={account.email}
            typeLabel={`${c.accountWord} ${typeLabel.toLowerCase()}`}
            greeting={c.greeting}
            sections={sections}
            menuLabel={c.menuLabel}
            closeLabel={c.closeLabel}
          />
        </div>
      </main>
    );
  }

  if (forgot) {
    return card(
      <form onSubmit={sendLink} className="space-y-4" noValidate>
        <h2 className="font-serif text-2xl">{c.forgotTitle}</h2>
        {sent ? (
          <div role="status" className="space-y-3 rounded-3xl border border-sand-200 bg-white p-5">
            <p className="text-[15px] font-medium text-charcoal">{c.sentTitle}</p>
            <p className="text-sm text-charcoal-700">{c.sentBody.replace('{email}', email.trim())}</p>
            <p className="text-sm text-charcoal-500">{c.sentNote}</p>
            <p className="text-sm text-charcoal-500">
              {c.sentHelp}{' '}
              <button
                type="button"
                disabled={busy}
                onClick={() => requestLink(true)}
                className="text-charcoal underline decoration-sand-300 underline-offset-4 hover:decoration-charcoal disabled:opacity-60"
              >
                {busy ? c.sending : c.sentAgain}
              </button>
            </p>
            {resent && <p className="text-sm text-charcoal">{c.sentResent}</p>}
          </div>
        ) : (
          <>
            <p className="text-sm text-charcoal-500">{c.forgotLead}</p>
            <label className="block text-sm font-medium text-charcoal">
              {c.email}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                maxLength={254}
                required
                className={input}
              />
            </label>
            <button type="submit" disabled={busy} className={primary}>
              {busy ? c.sending : c.forgotSend}
            </button>
          </>
        )}
        {error && (
          <p role="alert" className="text-sm text-terracotta-700">
            {error}
          </p>
        )}
        <p>
          <button
            type="button"
            onClick={() => {
              setForgot(false);
              setSent(false);
              setResent(false);
              setError('');
            }}
            className="text-sm text-charcoal-500 underline decoration-sand-300 underline-offset-4 hover:text-charcoal"
          >
            {c.backToLogin}
          </button>
        </p>
      </form>,
    );
  }

  const proTypes = [
    { id: 'pro', label: c.pro, hint: c.proHint },
    { id: 'partner', label: c.partner, hint: c.partnerHint },
  ] as const;
  const signup = mode === 'signup';
  const professional = signup && kind !== 'traveler';

  return (
    <AuthScreen photo={photo}>
      <div className="flex w-full max-w-[420px] flex-col gap-[22px] rounded-[20px] border border-sand-200 bg-white p-8 shadow-soft">
        <div className="flex gap-1 rounded-pill bg-[#F1EDE3] p-1" role="group">
          {(['signup', 'login'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setError('');
              }}
              className={`min-h-11 flex-1 rounded-pill px-3 text-sm font-medium transition ${
                mode === m ? 'bg-charcoal text-cream' : 'text-charcoal hover:bg-sand-200'
              }`}
            >
              {m === 'signup' ? c.modeSignup : c.modeLogin}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-serif text-[30px] font-normal leading-[1.15]">
            {signup ? (professional ? c.proWelcome : c.welcome) : c.welcomeBack}
          </h2>
          <p className="text-[15px] leading-normal text-[#5F5A52]">
            {signup ? (professional ? c.proWelcomeLead : c.welcomeLead) : c.welcomeBackLead}
          </p>
        </div>

        {FACEBOOK_LOGIN && (mode === 'login' || kind === 'traveler') && (
          <div>
            <a
              href={`/api/pro-auth/facebook${locale === 'en' ? '?lang=en' : ''}`}
              className="flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#CFC8BA] bg-white text-[15px] font-medium text-charcoal"
            >
              {c.facebook}
            </a>
            <p className="mt-4 text-center text-[13px] text-[#5F5A52]">{c.or}</p>
          </div>
        )}

        <form onSubmit={submit} className="flex flex-col gap-[22px]" noValidate>
          {professional && (
            <fieldset>
              <legend className="text-sm font-medium text-charcoal">{c.who}</legend>
              <div className="mt-2 grid gap-2">
                {proTypes.map((t) => (
                  <label
                    key={t.id}
                    className={`cursor-pointer rounded-xl border px-4 py-3 transition ${
                      kind === t.id
                        ? 'border-terracotta-700 bg-terracotta-50'
                        : 'border-[#CFC8BA] bg-white hover:border-charcoal-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="kind"
                      value={t.id}
                      checked={kind === t.id}
                      onChange={() => setKind(t.id)}
                      className="sr-only"
                    />
                    <span className="block text-[15px] font-semibold text-charcoal">{t.label}</span>
                    <span className="mt-0.5 block text-[13px] text-[#5F5A52]">{t.hint}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {signup && kind === 'pro' && <ProSteps steps={[...c.stepLabels]} current={1} />}
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-email" className="text-sm font-medium">
              {c.email}
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              maxLength={254}
              required
              placeholder={c.emailPlaceholder}
              className={input}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="auth-password" className="text-sm font-medium">
              {c.password}
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={signup ? 'new-password' : 'current-password'}
              minLength={8}
              maxLength={72}
              required
              className={input}
            />
            {signup && <span className="text-[13px] text-[#5F5A52]">{c.passwordHint}</span>}
          </div>
          <button type="submit" disabled={busy} className={primary}>
            {busy ? c.sending : !signup ? c.submitLogin : kind === 'pro' ? c.continueProPrefix : c.continueUp}
          </button>
          {error && (
            <p role="alert" className="text-sm text-terracotta-700">
              {error}
            </p>
          )}
          {!signup && (
            <button
              type="button"
              onClick={() => {
                setForgot(true);
                setError('');
              }}
              className="self-start text-sm text-terracotta-700 underline underline-offset-4 hover:text-terracotta-800"
            >
              {c.forgot}
            </button>
          )}
        </form>
      </div>

      <div className="flex w-full max-w-[420px] flex-col gap-3.5 text-sm leading-normal text-[#5F5A52]">
        {signup && (
          <div className="flex items-center justify-between gap-3 rounded-[14px] bg-[#F1EDE3] px-[18px] py-4">
            <span>{professional ? c.travelerPrompt : c.proPrompt}</span>
            <button
              type="button"
              onClick={() => setKind(professional ? 'traveler' : 'pro')}
              className="whitespace-nowrap font-semibold text-terracotta-700 underline underline-offset-4 hover:text-terracotta-800"
            >
              {professional ? c.travelerAccount : c.proAccount}
            </button>
          </div>
        )}
        <p>
          {c.legalBefore}
          <a href={`${prefix}/mentions-legales`} className={legalLink}>
            {c.terms}
          </a>
          {c.legalAnd}
          <a href={`${prefix}/confidentialite`} className={legalLink}>
            {c.privacy}
          </a>
          {c.legalMiddle}
          <a href={`${prefix}/explore`} className={legalLink}>
            {c.exploreNoAccount}
          </a>
          .
        </p>
      </div>
    </AuthScreen>
  );
}
