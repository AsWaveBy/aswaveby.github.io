import { origin, routes } from '../site.mjs';

export function GET() {
  const entries = routes.map(({ path, lastmod }) =>
    `  <url><loc>${origin}${path}</loc><lastmod>${lastmod}</lastmod></url>`
  );
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
