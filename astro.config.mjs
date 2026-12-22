import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tachi.group',
  // One page with a small stylesheet: inlining saves a render-blocking request.
  // Built files go in /files/, not /_astro/: Vercel caches everything under /_astro/ for a year,
  // and that includes "not found" replies, so one failed image load would stick in the browser.
  build: { inlineStylesheets: 'always', assets: 'files' },
});
