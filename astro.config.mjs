import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from "@astrojs/tailwind";
import sitemap from '@astrojs/sitemap';

// Permanent redirects for pages that moved or were retired.
//
// In a static build Astro can only emit a meta-refresh page for these, so
// public/_redirects carries the SAME rules as real HTTP 301s on Cloudflare
// Pages (with and without the trailing slash). Keep the two in sync.
const to = (destination) => ({ status: 301, destination });

const redirects = {
  // The CV page became the company "About us" page.
  '/cv': to('/about/'),
  '/es/cv': to('/es/about/'),

  // Posts removed from the company blog, and the tag pages that only they filled.
  '/blog/phv-prep-uk-is-live': to('/blog/'),
  '/blog/emplyee-management-mobile-application-for-retail': to('/blog/'),
  ...Object.fromEntries(
    ['knowledge', 'drivers', 'exams', 'licensing', 'training', 'authentication'].map((tag) => [`/blog/tag/${tag}`, to('/blog/')]),
  ),
};

// "Projects" became the company "Products" section, in both languages.
const movedProjects = ['yongchivo-tools', 'file-converter', 'analytics-dashboard'];
const retiredProjects = ['uno', 'yongchivo-games', 'portfolio', 'mylocation', 'blackdoghunter', 'kiosk-os'];
for (const lang of ['', '/es']) {
  redirects[`${lang}/projects`] = to(`${lang}/products/`);
  redirects[`${lang}/projects/phv-prep-uk`] = to('/phv-prep-uk/'); // English-only section
  for (const slug of movedProjects) redirects[`${lang}/projects/${slug}`] = to(`${lang}/products/${slug}/`);
  // "Meti" was a working title: neutral slug until the final name exists.
  redirects[`${lang}/projects/meti`] = to(`${lang}/products/goals-app/`);
  for (const slug of retiredProjects) redirects[`${lang}/projects/${slug}`] = to(`${lang}/products/`);
}

// https://astro.build/config
export default defineConfig({
  site: 'https://yongchivo.com',
  redirects,
  integrations: [mdx(), tailwind(), sitemap()]
});
