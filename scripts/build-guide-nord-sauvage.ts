/**
 * Builds public/guides/nord-sauvage.pdf, the free "Nord sauvage" road trip guide offered to visitors from Tourist.
 * Every sentence comes from the site's own content (road trips, place pages, ONTT stays); a figure the site does not
 * have (price, opening hours) is left out. Run again after a content change:
 *
 *   npx tsx scripts/build-guide-nord-sauvage.ts
 *
 * The PDF is printed with Chromium through Playwright, which is not a dependency of the site: it is only needed here.
 * LOGO=<png> uses a smaller logo than public/icons/tunisia-go-logo-1024.png, which keeps the PDF light.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

import { STAYS, STAYS_SOURCE, type StayKind } from '../data/stays';
import { formatDuration, formatKm, summarizeRoute } from '../lib/geo';
import { getCatalog } from '../lib/i18n/catalog';

const catalog = getCatalog('fr');
const place = (id: string) => {
  const p = catalog.placeById[id];
  if (!p) throw new Error(`Unknown place ${id}`);
  return p;
};
const trip = catalog.itineraries.find((i) => i.id === 'wild-north');
if (!trip) throw new Error('Missing road trip wild-north');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function stop(id: string, n?: number): string {
  const p = place(id);
  const meta = [p.visitDuration && `Visite : ${p.visitDuration.toLowerCase()}`, p.insights.bestTime && `Quand : ${p.insights.bestTime}`]
    .filter(Boolean)
    .map((m) => esc(String(m)))
    .join(' · ');
  return `<section class="stop">
    <h3>${n ? `<span class="n">${n}</span>` : ''}${esc(p.name)} <small>${esc(p.tagline)}</small></h3>
    <p>${esc(p.description)}</p>
    ${p.insights.food ? `<p class="tip"><b>À table.</b> ${esc(p.insights.food)}</p>` : ''}
    ${p.insights.customs ? `<p class="tip"><b>Bon à savoir.</b> ${esc(p.insights.customs)}</p>` : ''}
    <p class="meta">${meta}</p>
  </section>`;
}

const route = summarizeRoute(trip.stops.map((id) => ({ id, coords: place(id).coords })));

const KINDS: Record<StayKind, string> = {
  charm: 'Hôtel de charme',
  aparthotel: 'Appart-hôtel',
  guesthouse: 'Chambre d’hôte',
  rural: 'Gîte rural',
  family: 'Pension de famille',
  camp: 'Campement',
};
const stayTowns: [string, string[]][] = [
  ['Bizerte et le lac Ichkeul', ['bizerte', 'ichkeul']],
  ['Tabarka et Aïn Draham', ['tabarka', 'ain-draham']],
];
const phone = (n: string) => `+216 ${n.replace(/(\d{2})(\d{3})(\d{3})/, '$1 $2 $3')}`;
const staysHtml = stayTowns
  .map(([title, ids]) => {
    const list = STAYS.filter((s) => s.near.some((n) => ids.includes(n)));
    return `<h3 class="town">${esc(title)}</h3><ul class="stays">${list
      .map(
        (s) =>
          `<li><b>${esc(s.name)}</b> · ${KINDS[s.kind]}${s.address ? ` · ${esc(s.address)}` : ''}${
            s.phones[0] ? ` · ${phone(s.phones[0])}` : ''
          }</li>`,
      )
      .join('')}</ul>`;
  })
  .join('');

const logoPath = process.env.LOGO ?? join(__dirname, '../public/icons/tunisia-go-logo-1024.png');
const logo = `data:image/png;base64,${readFileSync(logoPath).toString('base64')}`;

const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Nord sauvage · Tunisia Go</title>
<style>
  @page { size: A4; margin: 0 }
  * { box-sizing: border-box }
  body { margin: 0; font: 10.2pt/1.5 'Inter', 'Liberation Sans', Arial, sans-serif; color: #1A1A1A; -webkit-print-color-adjust: exact; print-color-adjust: exact }
  .page { width: 210mm; height: 297mm; padding: 18mm 18mm 16mm; background: #FAF6F0; page-break-after: always; position: relative; overflow: hidden }
  .page:last-child { page-break-after: auto }
  h1, h2, h3 { font-family: 'Fraunces', Georgia, 'Liberation Serif', serif; font-weight: 600; margin: 0 }
  h2 { font-size: 20pt; line-height: 1.15; margin-bottom: 4mm }
  h3 { font-size: 12.5pt; margin: 0 0 1.2mm }
  h3 small { display: block; font: 400 9.5pt 'Inter', 'Liberation Sans', sans-serif; color: #6b6b6b; margin-top: 0.5mm }
  .n { display: inline-grid; place-items: center; width: 6mm; height: 6mm; border: 1px solid #B04A30; border-radius: 50%; color: #B04A30; font: 600 9pt 'Inter', sans-serif; margin-right: 2.5mm; vertical-align: 1px }
  p { margin: 0 0 2mm }
  .kicker { font-size: 8pt; letter-spacing: .22em; text-transform: uppercase; color: #B04A30; margin-bottom: 3mm }
  .stop { padding: 3.2mm 0; border-top: 1px solid #E4D9C8 }
  .stop p { max-width: 165mm }
  .tip { font-size: 9.3pt; color: #3d3d3d }
  .tight .stop { padding: 2.2mm 0 }
  .tight .stop p { margin-bottom: 1.4mm }
  .tight .tip { font-size: 9pt }
  .meta { font-size: 8.6pt; color: #6b6b6b; margin: 1mm 0 0 }
  .cover { background: #1A1A1A; color: #FAF6F0 }
  .cover img { width: 34mm; height: 34mm; border-radius: 50%; display: block }
  .cover h1 { font-size: 58pt; line-height: .98; margin: 38mm 0 6mm; font-weight: 400 }
  .cover h1 i { color: #E87A5D }
  .cover .lead { font-size: 13pt; max-width: 130mm; color: #F4EDE2 }
  .facts { display: flex; gap: 10mm; margin-top: 14mm; border-top: 1px solid #ffffff33; padding-top: 6mm }
  .facts div { font-size: 8.5pt; color: #ffffffaa; text-transform: uppercase; letter-spacing: .14em }
  .facts b { display: block; font: 600 15pt 'Fraunces', Georgia, 'Liberation Serif', serif; color: #FAF6F0; letter-spacing: 0; text-transform: none; margin-top: 1mm }
  .cover .foot { position: absolute; left: 18mm; right: 18mm; bottom: 16mm; font-size: 9pt; color: #ffffffaa }
  .town { margin: 5mm 0 2mm; font-size: 12pt }
  .stays { margin: 0; padding-left: 5mm; font-size: 9.6pt }
  .stays li { margin-bottom: 1.6mm }
  .note { font-size: 8.8pt; color: #5a5a5a; margin-top: 4mm }
  .cta { margin-top: 9mm; padding: 6mm 7mm; border: 1px solid #1A1A1A; border-radius: 3mm }
  .cta b { font: 600 13pt 'Fraunces', Georgia, 'Liberation Serif', serif }
  .folio { position: absolute; left: 18mm; right: 18mm; bottom: 9mm; display: flex; justify-content: space-between; font-size: 8pt; color: #8a8a8a }
</style></head><body>

<div class="page cover">
  <img src="${logo}" alt="Tunisia Go">
  <h1>Nord<br><i>sauvage</i></h1>
  <p class="lead">Un road trip dans le nord de la Tunisie : des caps et du lac Ichkeul aux forêts de chênes-lièges de la Kroumirie, avec Dougga et les sites romains du nord-ouest.</p>
  <div class="facts">
    <div>Durée du road trip<b>${trip.days} jours</b></div>
    <div>Étapes<b>${trip.stops.length}</b></div>
    <div>Route (estimation)<b>environ ${formatKm(route.totalKm)}</b></div>
    <div>Au volant (estimation)<b>environ ${formatDuration(route.totalMinutes)}</b></div>
  </div>
  <p class="foot">Guide gratuit Tunisia Go · tunisiagoo.com · Offre Tourist</p>
</div>

<div class="page">
  <p class="kicker">Le road trip</p>
  <h2>${esc(trip.name)} : de Bizerte à Aïn Draham</h2>
  <p>${esc(trip.description)}</p>
  ${stop(trip.stops[0], 1)}${stop(trip.stops[1], 2)}${stop(trip.stops[2], 3)}
  <div class="folio"><span>Tunisia Go · Nord sauvage</span><span>2</span></div>
</div>

<div class="page">
  <p class="kicker">Le road trip, suite</p>
  ${stop(trip.stops[3], 4)}${stop(trip.stops[4], 5)}${stop(trip.stops[5], 6)}${stop(trip.stops[6], 7)}
  <p class="note">Distances et durées : estimations calculées par le site à vol d’oiseau, majorées pour la route. Vérifiez votre trajet avant de partir.</p>
  <div class="folio"><span>Tunisia Go · Nord sauvage</span><span>3</span></div>
</div>

<div class="page tight">
  <p class="kicker">Pour prolonger</p>
  <h2>Dougga et le nord-ouest romain</h2>
  <p>Depuis la Kroumirie, la route mène aux grands sites romains du nord-ouest, presque sans foule.</p>
  ${stop('dougga')}${stop('bulla-regia')}${stop('chemtou')}${stop('el-feidja')}
  <div class="folio"><span>Tunisia Go · Nord sauvage</span><span>4</span></div>
</div>

<div class="page">
  <p class="kicker">Où dormir</p>
  <h2>Hébergements classés ONTT</h2>
  <p>Une sélection tirée de l’annuaire officiel de l’ONTT, près des étapes du road trip. Le site ne vérifie ni les tarifs ni les disponibilités : appelez avant de venir.</p>
  ${staysHtml}
  <p class="note">Source : ${esc(STAYS_SOURCE.label)} (${esc(STAYS_SOURCE.url)}). Coordonnées à confirmer auprès de l’établissement.</p>
  <div class="cta">
    <b>Et maintenant, votre itinéraire sur mesure</b>
    <p style="margin-top:2mm">Écrivez-nous sur WhatsApp au +216 55 739 000 et dites que vous venez de Tourist. Envoyez vos dates, la région et vos centres d’intérêt : nous vous répondons sous 48 h, gratuitement et sans engagement.</p>
    <p style="margin:0">Toute l’offre : tunisiagoo.com/offre-tourist</p>
  </div>
  <p class="note">Tunisia Go est un guide indépendant : il ne vend ni voyage ni réservation. Les informations sont données à titre indicatif ; vérifiez horaires, accès et conditions de sécurité avant de partir.</p>
  <div class="folio"><span>Tunisia Go · Nord sauvage</span><span>5</span></div>
</div>
</body></html>`;

async function main() {
  const htmlPath = process.env.HTML_OUT ?? join(__dirname, '../public/guides/nord-sauvage.html.tmp');
  writeFileSync(htmlPath, html);
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`file://${htmlPath}`);
  await page.pdf({ path: join(__dirname, '../public/guides/nord-sauvage.pdf'), preferCSSPageSize: true, printBackground: true });
  await browser.close();
}

void main().then(() => {
  if (!process.env.HTML_OUT) require('node:fs').unlinkSync(join(__dirname, '../public/guides/nord-sauvage.html.tmp'));
});
