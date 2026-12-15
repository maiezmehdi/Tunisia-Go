/**
 * "Tourist Friendly" badge, from the code Tourist gives to partners (partners.tourist.com/badges/93775): a link to the
 * Tunisia Go page on Tourist around an SVG that Tourist hosts. It is the "featured" version, light or dark, in the
 * page's language; nothing here is drawn or invented by the site.
 */
const BADGE_ID = '93775';
const BADGE_LINK = `https://tourist.com/p/${BADGE_ID}?s=website`;

export default function TouristBadge({
  tone = 'dark',
  lang = 'fr',
  className = '',
}: {
  tone?: 'dark' | 'light';
  lang?: 'fr' | 'en';
  className?: string;
}) {
  // The footer's "light" tone is light text on a dark band, which takes the dark badge.
  const theme = tone === 'light' ? 'dark' : 'light';
  const src = `https://badge.tourist.com/badge/${BADGE_ID}.svg?variant=featured&theme=${theme}&msg=discount&lang=${lang}&v=2`;
  return (
    <div className={className}>
      <a href={BADGE_LINK} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          height={60}
          alt="Tourist Friendly – special offers for Tourist Card holders"
          loading="lazy"
          style={{ border: 0, height: 60, width: 'auto', maxWidth: 'none' }}
        />
      </a>
    </div>
  );
}
