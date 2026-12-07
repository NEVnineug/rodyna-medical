import type { APIRoute } from 'astro';
import { services, serviceUrl } from '../data/services';
import { doctors } from '../data/doctors';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://rodyna-medical.com.ua');
  const pages: { path: string; priority: string }[] = [
    { path: '/', priority: '1.0' },
    { path: '/poslugy/', priority: '0.9' },
    ...services.map((s) => ({ path: serviceUrl(s.slug), priority: s.kind === 'direction' ? '0.9' : '0.8' })),
    { path: '/tsiny/', priority: '0.9' },
    { path: '/likari/', priority: '0.8' },
    ...doctors.map((d) => ({ path: `/likari/${d.slug}/`, priority: '0.6' })),
    { path: '/pro-nas/', priority: '0.6' },
    { path: '/kontakty/', priority: '0.7' },
  ];
  const lastmod = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + p.path, base).href}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
