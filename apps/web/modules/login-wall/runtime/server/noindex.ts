import { defineEventHandler, getRequestURL, setResponseHeader, setResponseStatus } from 'h3';

// Closed B2B shop: no crawling, no indexing, no sitemap (category URLs would reveal brands).
const ROBOTS_TXT = 'User-agent: *\nDisallow: /\n';
const SITEMAP_PATH = /^\/sitemap(\.xml|_[^/]*\.xml|\/.*)?$/i;

export default defineEventHandler((event) => {
  setResponseHeader(event, 'X-Robots-Tag', 'noindex, nofollow');

  const path = getRequestURL(event).pathname;

  if (path === '/robots.txt') {
    setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8');
    return ROBOTS_TXT;
  }

  if (SITEMAP_PATH.test(path)) {
    setResponseStatus(event, 404);
    setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8');
    return 'Not Found';
  }
});
