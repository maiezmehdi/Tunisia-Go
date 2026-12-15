'use client';

import { MessageCircle } from 'lucide-react';

import { track } from '@/lib/analytics';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { touristWhatsAppUrl } from '@/lib/touristOffer';

const LABEL = { fr: 'Demander mon itinéraire', en: 'Request my itinerary' } as const;

const VARIANTS = {
  /** On a light background. */
  solid: 'bg-charcoal text-cream hover:bg-terracotta',
  /** On a dark background (photo, charcoal band). */
  light: 'bg-cream text-charcoal hover:bg-terracotta hover:text-cream',
  /** Main call to action on a light background (terracotta, as the rest of the site's accents). */
  accent: 'bg-terracotta-700 text-cream hover:bg-charcoal',
} as const;

/**
 * "Demander mon itinéraire": opens WhatsApp with the Tourist message already written. The click is counted twice,
 * without any identifier: by the site's own link counter (kind "whatsapp", see ClickTracker) and, when the visitor
 * accepted statistics, as a `tourist_whatsapp_click` event that says which button it was.
 */
export default function TouristWhatsAppButton({
  source,
  variant = 'solid',
  className = '',
}: {
  /** Where the button sits (home-band, offre-tourist…), to tell the buttons apart in the statistics. */
  source: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
}) {
  const { locale } = useLocale();
  return (
    <a
      href={touristWhatsAppUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('tourist_whatsapp_click', { source, locale })}
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-pill px-6 py-3 text-sm font-medium transition ${VARIANTS[variant]} ${className}`}
    >
      <MessageCircle aria-hidden className="h-4 w-4" />
      {LABEL[locale]}
    </a>
  );
}
