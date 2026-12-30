import { person } from '../content/site.ts';
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', person.url)}\n`);
