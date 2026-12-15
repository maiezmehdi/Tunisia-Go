'use client';

import { Download } from 'lucide-react';

import { track } from '@/lib/analytics';
import { useLocale } from '@/lib/i18n/LocaleProvider';
import { TOURIST_GUIDE_URL } from '@/lib/touristOffer';

const LABEL = { fr: 'Télécharger le guide (PDF)', en: 'Download the guide (PDF)' } as const;

/** Download of the "Nord sauvage" road trip guide (public/guides). Counted as an event when statistics are on. */
export default function TouristGuideButton({ className = '' }: { className?: string }) {
  const { locale } = useLocale();
  return (
    <a
      href={TOURIST_GUIDE_URL}
      download
      onClick={() => track('tourist_guide_download', { locale })}
      className={`inline-flex items-center justify-center gap-2.5 rounded-pill border border-charcoal/30 px-6 py-3 text-sm font-medium text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-cream ${className}`}
    >
      <Download aria-hidden className="h-4 w-4" />
      {LABEL[locale]}
    </a>
  );
}
