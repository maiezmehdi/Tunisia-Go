import type { Locale } from '@/lib/i18n/config';

/**
 * The free offer published on the Tourist platform: a road trip guide and a tailor-made itinerary sent by WhatsApp.
 * The WhatsApp number is the business number already used by the site; nothing here is secret.
 */
export const TOURIST_WHATSAPP = '21655739000';
export const TOURIST_PROFILE_URL = 'https://tourist.com/tunisiago';
/** The downloadable guide, in /public/guides (see scripts/build-guide-nord-sauvage.mjs). */
export const TOURIST_GUIDE_URL = '/guides/nord-sauvage.pdf';

const MESSAGE: Record<Locale, string> = {
  fr: 'Bonjour, je viens de Tourist. Mes dates : ... Région : ... Centres d’intérêt : ...',
  en: 'Hello, I come from Tourist. My dates: ... Region: ... Interests: ...',
};

/** WhatsApp link with the message already written, for the visitor to complete. */
export function touristWhatsAppUrl(locale: Locale): string {
  return `https://wa.me/${TOURIST_WHATSAPP}?text=${encodeURIComponent(MESSAGE[locale])}`;
}
