// Vercel function: writes each WhatsApp click to the runtime logs (search for "wa-click").
// No cookies, nothing personal: unit, button and page language only.
// ponytail: logs expire (1 hour on Hobby, 1 day on Pro); send clicks to a store for long-term totals.
import { readClick } from './_click.js';

export async function POST(request) {
  const click = await readClick(request);
  if (click) console.log('wa-click', JSON.stringify(click));
  return new Response(null, { status: 204 });
}
