// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Основний домен — rodyna-medical.com.ua (base = '/').
 * Для попереднього перегляду на GitHub Pages сайт живе в підпапці (/rodyna-medical/),
 * тому workflow передає SITE_URL та BASE_PATH через змінні середовища.
 */
const SITE = process.env.SITE_URL || 'https://rodyna-medical.com.ua';
const BASE = process.env.BASE_PATH || '/';

/**
 * Якщо сайт зібрано з base-шляхом, додаємо його до внутрішніх посилань виду href="/…"
 * у готовому HTML. Ресурси Astro (/_astro/…) уже мають base, тому їх не чіпаємо.
 * @returns {import('astro').AstroIntegration}
 */
function basePathLinks() {
  return {
    name: 'base-path-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const prefix = BASE.replace(/\/+$/, '');
        if (!prefix) return;
        const escaped = prefix.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(\\s(?:href|src|action)=")/(?!/|${escaped}/)`, 'g');
        const root = fileURLToPath(dir);
        let files = 0;
        const walk = async (/** @type {string} */ d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              const out = html.replace(re, `$1${prefix}/`);
              if (out !== html) {
                await writeFile(p, out);
                files++;
              }
            }
          }
        };
        await walk(root);
        logger.info(`base "${prefix}/" додано до посилань у ${files} HTML-файлах`);
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [basePathLinks()],
});
