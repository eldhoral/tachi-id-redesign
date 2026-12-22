// Static assets are served before this Worker runs; it only sees paths with no matching file.
// Its one job: count WhatsApp clicks per unit and button in Workers Analytics Engine
// (no cookies, nothing personal: unit, button and page language only).
import { readClick } from './api/_click.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/wa/') return env.ASSETS.fetch(request);

    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    const click = await readClick(request);
    if (click) env.CLICKS?.writeDataPoint({ blobs: [click.unit, click.place, click.lang], indexes: [click.unit] });
    return new Response(null, { status: 204 });
  },
};
