import { withBase } from '../lib/paths.js';
import { getPosts, title, description } from '../lib/content.js';
import { xml } from '../lib/xml.js';
export async function GET({ site }) {
  const posts = await getPosts();
  const items = posts
    .map(
      (p) =>
        `<item><title>${xml(p.title)}</title><link>${xml(new URL(withBase(`/posts/${p.slug}/`), site))}</link><guid>${xml(new URL(withBase(`/posts/${p.slug}/`), site))}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${xml(p.summary || '')}</description></item>`,
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(title)}</title><link>${xml(new URL(withBase('/'), site))}</link><description>${xml(description)}</description>${items}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
