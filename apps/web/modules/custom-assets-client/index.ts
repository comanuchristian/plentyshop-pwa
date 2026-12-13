import { addPlugin, createResolver, defineNuxtModule } from 'nuxt/kit';
import { resolveSafeModeDefault } from './runtime/utils/safeMode';

export default defineNuxtModule({
  meta: {
    name: 'custom-assets-client',
  },
  setup(_options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // Overrides the frontend default from settings.config; a value saved in the editor still wins.
    nuxt.options.runtimeConfig.public.customAssetsSafeMode = resolveSafeModeDefault(
      process.env.NUXT_PUBLIC_CUSTOM_ASSETS_SAFE_MODE,
    );

    addPlugin(resolver.resolve('./runtime/plugins/custom-assets.client'));
  },
});
