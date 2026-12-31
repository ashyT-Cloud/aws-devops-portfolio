// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://d1t3d4nb1f9ae3.cloudfront.net',
  integrations: [sitemap()],
});
