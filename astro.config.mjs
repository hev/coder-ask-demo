import { defineConfig } from 'astro/config';
import hevAsk from '@hevmind/ask';
import cloudflare from '@astrojs/cloudflare';

// Demo: Coder's published docs (coder/coder, pinned to the v2.34.3 release tag)
// vendored into an Astro content collection so @hevmind/ask can search them.
// Slugs preserve coder.com/docs's paths (/docs/admin/templates), and headings
// are slugged with github-slugger so deep links line up. Doc pages prerender to
// static HTML; the /api/ask search endpoint renders on demand as a Cloudflare
// Pages Function.
export default defineConfig({
  output: 'server',
  adapter: cloudflare(),
  integrations: [
    hevAsk({
      collections: ['docs'],
      basePath: '/docs/',
      // Coder's docs are large (458 pages); chunk at ## only to keep the digest
      // graph a reasonable size. The digest build (corpus/assemble) uses the same
      // depth so node ids line up with the runtime keyword index.
      chunkHeadingDepth: 2,
    }),
  ],
});
