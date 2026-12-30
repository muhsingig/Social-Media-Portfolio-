import { defineConfig } from 'astro/config';
import { person } from './src/content/site.ts';

export default defineConfig({
  site: person.url,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always', format: 'directory' },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
