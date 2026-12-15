import type { CategoryId } from '@/data/types';

/**
 * One small line icon (24 x 24 grid, stroke only) and one colour per category. The map pins and the filter pills use
 * the same pair, so a pin can be read from the filters at a glance.
 */
export const CATEGORY_GLYPHS: Record<CategoryId, string> = {
  heritage:
    '<path d="M3 21h18"/><path d="M5 21V10"/><path d="M9.5 21V10"/><path d="M14.5 21V10"/><path d="M19 21V10"/><path d="M3 10 12 4l9 6"/>',
  sahara: '<circle cx="17.5" cy="7" r="2.5"/><path d="M2 20c3.5-7 7.5-8 10-3.5 1.7-2.4 4-3 10-1"/>',
  beach: '<path d="M2 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 5-1"/><path d="M2 16c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1.5 5-1"/>',
  culture: '<path d="M9 3h6"/><path d="M10 3v3c-3 2-4 5-4 8a6 6 0 0 0 12 0c0-3-1-6-4-8V3"/>',
  culinary:
    '<path d="M4 3v5a3 3 0 0 0 6 0V3"/><path d="M7 3v18"/><path d="M17 3c-2 2-3 5-3 8h3"/><path d="M17 3v18"/>',
  souk: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  camping: '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
  cycling:
    '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
};

/** Earthy colours, dark enough for a white icon. */
export const CATEGORY_COLORS: Record<CategoryId, string> = {
  heritage: '#6b4a2b',
  sahara: '#a8821f',
  beach: '#2f7f9a',
  culture: '#7b5ea7',
  culinary: '#d4742c',
  souk: '#b0447a',
  camping: '#b04a30',
  cycling: '#5b6b4a',
};

/** An inline SVG string for the map pins (Leaflet takes HTML). */
export function glyphSvg(category: CategoryId): string {
  const inner = CATEGORY_GLYPHS[category];
  return inner
    ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`
    : '';
}
