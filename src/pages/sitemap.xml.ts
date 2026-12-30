import { brands, person } from '../content/site.ts';
const paths = ['/', '/quick', ...brands.map((b) => `/voice/${b.slug}`)];
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${new URL(p, person.url)}</loc></url>`).join('')}</urlset>\n`, { headers: { 'content-type': 'application/xml' } });
