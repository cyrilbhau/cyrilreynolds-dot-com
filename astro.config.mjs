import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://website.reyncorp.xyz',
  integrations: [mdx(), sitemap()],
  vite: {
    server: {
      host: true,
    },
  },
});
