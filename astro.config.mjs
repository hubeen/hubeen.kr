import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hubeen.kr',
  integrations: [sitemap()],
  output: 'static',
});
