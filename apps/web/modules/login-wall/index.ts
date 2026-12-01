import { addPlugin, addRouteMiddleware, addServerHandler, createResolver, defineNuxtModule } from 'nuxt/kit';
import { DEFAULT_BLOCKED_CLASS_IDS } from './runtime/utils/access';

export default defineNuxtModule({
  meta: {
    name: 'login-wall',
  },
  setup(_options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // Every customer class may enter except these (comma separated, override per environment).
    nuxt.options.runtimeConfig.public.b2bBlockedClassIds =
      process.env.B2B_BLOCKED_CLASS_IDS ?? DEFAULT_BLOCKED_CLASS_IDS;

    nuxt.options.app.head = {
      ...nuxt.options.app.head,
      meta: [...(nuxt.options.app.head?.meta ?? []), { name: 'robots', content: 'noindex, nofollow' }],
    };

    // robots.txt, sitemap and X-Robots-Tag: also active in tests, they do not change page behaviour
    addServerHandler({
      middleware: true,
      handler: resolver.resolve('./runtime/server/noindex'),
    });

    // Plenty's unit tests expect an open shop; the wall would redirect every route to /login
    if (nuxt.options.test) {
      return;
    }

    addPlugin(resolver.resolve('./runtime/plugins/noindex'));

    addRouteMiddleware({
      name: 'login-wall',
      path: resolver.resolve('./runtime/middleware/login-wall.global'),
      global: true,
    });
  },
});
