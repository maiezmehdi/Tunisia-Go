'use client';

import { useEffect, useRef, useState } from 'react';

import { useLocale, useLocalePath } from '@/lib/i18n/LocaleProvider';

/** One entry in the top bar for the two reference pages, Guides and Practical info, instead of two separate links. */
export default function HeaderMenu({ linkClass }: { linkClass: string }) {
  const lp = useLocalePath();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDown);
    };
  }, [open]);
  const item = 'block whitespace-nowrap px-4 py-2 text-sm text-charcoal-700 transition hover:bg-sand-50 hover:text-charcoal';
  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`${linkClass} inline-flex items-center gap-1.5`}
      >
        {t.guidesAndPractical}
        <svg aria-hidden viewBox="0 0 10 6" className={`h-1.5 w-2.5 transition ${open ? 'rotate-180' : ''}`}>
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-44 overflow-hidden rounded-2xl border border-sand-200 bg-cream py-1.5 shadow-soft">
          <a href={lp('/pratique')} className={item}>
            {t.practical}
          </a>
          <a href={lp('/guides')} className={item}>
            {t.guides}
          </a>
        </div>
      )}
    </div>
  );
}
