/**
 * Place for the "Tourist Friendly" badge. Tourist gives an HTML snippet; paste it in `BADGE_HTML` below and the footer
 * shows it. Left empty on purpose: nothing is displayed until the real code is here, and no badge is invented.
 */
const BADGE_HTML = '';

export default function TouristBadge({ className = '' }: { className?: string }) {
  if (!BADGE_HTML) return null;
  return <div className={className} dangerouslySetInnerHTML={{ __html: BADGE_HTML }} />;
}
