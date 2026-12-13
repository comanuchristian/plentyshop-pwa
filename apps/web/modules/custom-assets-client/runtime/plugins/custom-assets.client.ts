import { loadCustomAssets } from '../utils/loadCustomAssets';

/**
 * The shop runs without SSR, so Plenty's server plugin that loads the custom assets never runs.
 * Load them in the browser: the editor lists them again and the shop can apply them (unless safe mode).
 * Not awaited on purpose: a slow or failing request must never delay or break the page.
 */
export default defineNuxtPlugin({
  name: 'custom-assets-client',
  setup() {
    const sdk = useSdk();
    const { setInitialData } = useCustomAssets();

    void loadCustomAssets((params) => sdk.plentysystems.getInit(params), setInitialData);
  },
});
