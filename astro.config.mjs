// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Change this to your production domain — used for sitemap, RSS and social cards.
  site: 'https://beehives-honeybee-apiary.netlify.app',

  integrations: [mdx(), sitemap()],

  // Prefetch links on hover for near-instant page transitions.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },

  // Self-hosted fonts: downloaded at build time and served from your own domain.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Fraunces',
      cssVariable: '--font-heading',
      weights: [500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      cssVariable: '--font-body',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
