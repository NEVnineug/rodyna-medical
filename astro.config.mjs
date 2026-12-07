// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rodyna-medical.com.ua',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
