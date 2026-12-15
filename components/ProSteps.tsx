/** The steps of the listing form: done steps carry a check, the current one is dark, the next ones outlined. */
export default function ProSteps({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-3 text-sm" aria-label={`${current}/${steps.length}`}>
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex items-center gap-2" aria-current={active ? 'step' : undefined}>
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] ${
                done
                  ? 'bg-[#5F5A52] text-white'
                  : active
                    ? 'bg-charcoal text-cream'
                    : 'border-[1.5px] border-[#8A8478] text-[#5F5A52]'
              }`}
            >
              {done ? (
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
              ) : (
                n
              )}
            </span>
            <span className={active ? 'font-semibold' : 'text-[#5F5A52]'}>{label}</span>
            {n < steps.length && (
              <span aria-hidden className={`ml-1 h-0.5 w-9 ${done ? 'bg-[#5F5A52]' : 'bg-[#CFC8BA]'}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export const PRO_STEP_LABELS = {
  fr: ['Compte créé', 'Vos infos', 'Votre profil', 'Publier'],
  en: ['Account created', 'Your details', 'Your profile', 'Publish'],
} as const;
