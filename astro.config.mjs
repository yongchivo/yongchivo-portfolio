import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://yongchivo.com',
  // The CV page became the company "About us" page. In a static build Astro can
  // only emit a meta-refresh page for these, so public/_redirects carries the
  // same rules as real HTTP 301s on Cloudflare Pages. Keep the two in sync.
  redirects: {
    '/cv': { status: 301, destination: '/about/' },
    '/es/cv': { status: 301, destination: '/es/about/' },
  },
  integrations: [mdx(), tailwind(), sitemap()]
});
