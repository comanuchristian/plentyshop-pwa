import { addRouteMiddleware, createResolver, defineNuxtModule } from 'nuxt/kit';

export default defineNuxtModule({
  meta: {
    name: 'login-wall',
  },
  setup(_options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // Each B2B customer gets its own customer class in plenty (6-14 since 11/2026).
    // Interim list until the wall reads the classes from the shop settings.
    nuxt.options.runtimeConfig.public.b2bClassIds = process.env.B2B_CLASS_IDS ?? '2,4,5,6,7,8,9,10,11,12,13,14';

    nuxt.options.app.head = {
      ...nuxt.options.app.head,
      meta: [...(nuxt.options.app.head?.meta ?? []), { name: 'robots', content: 'noindex, nofollow' }],
    };

    // Plenty's unit tests expect an open shop; the wall would redirect every route to /login
    if (nuxt.options.test) {
      return;
    }

    addRouteMiddleware({
      name: 'login-wall',
      path: resolver.resolve('./runtime/middleware/login-wall.global'),
      global: true,
    });
  },
});
