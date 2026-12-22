// Checks one WhatsApp click beacon. Shared by the Vercel function (api/wa.js) and worker.js.
// Vercel does not publish files in api/ that start with an underscore.
const UNITS = new Set(['group', 'logistics', 'ads', 'garage', 'tech', 'foodworks']);
const PLACES = new Set(['nav', 'hero', 'services', 'units', 'chat', 'contact', 'footer', 'dock']);

/** The click as { unit, place, lang }, or null when it is malformed or not from our own pages. */
export async function readClick(request) {
  const origin = request.headers.get('Origin');
  if (origin && !origin.endsWith(`//${request.headers.get('Host')}`)) return null;
  const { unit, place, lang } = (await request.json().catch(() => null)) ?? {};
  return UNITS.has(unit) && PLACES.has(place) && (lang === 'id' || lang === 'en') ? { unit, place, lang } : null;
}
