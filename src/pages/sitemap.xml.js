import { withBase } from '../lib/paths.js';
import { getPosts, topicTags, starter } from '../lib/content.js';
import { xml } from '../lib/xml.js';
export async function GET({ site }) {
  const posts = await getPosts();
  const paths = [
    '/',
    '/archive/',
    ...(starter === 'devlog' ? ['/series/'] : []),
    ...posts.map((p) => `/posts/${p.slug}/`),
    ...new Set(
      posts.flatMap(topicTags).map((t) => `/tags/${encodeURIComponent(t)}/`),
    ),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${xml(new URL(withBase(path), site))}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
