import { describe, expect, it } from 'vitest';
import { createApp, toWebHandler } from 'h3';
import noindex from '../runtime/server/noindex';

const app = createApp();
app.use(noindex);
app.use(() => 'page');
const handler = toWebHandler(app);
const get = (path: string) => handler(new Request(`https://shop.test${path}`));

describe('login-wall noindex server middleware', () => {
  it('serves a robots.txt that disallows everything', async () => {
    const res = await get('/robots.txt');
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('User-agent: *\nDisallow: /\n');
  });

  it.each(['/sitemap.xml', '/sitemap/Sitemap_itemCategory.xml', '/sitemap/content-sitemap.xml', '/sitemap_index.xml'])(
    'hides %s',
    async (path) => {
      expect((await get(path)).status).toBe(404);
    },
  );

  it('sets X-Robots-Tag on every response and passes other paths through', async () => {
    const res = await get('/legal-disclosure/');
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('page');
    expect(res.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });

  it('does not touch paths that only start with sitemap-like words', async () => {
    expect((await get('/sitemaps-info/')).status).toBe(200);
  });
});
