import type { Asset } from '@plentymarkets/shop-api';
import type { GetInitForAssets } from './types';

/** Asks getInit for the custom assets only; everything else is loaded elsewhere already. */
export const CUSTOM_ASSETS_ONLY = {
  exclude: {
    robots: true,
    settings: true,
    session: true,
    categories: true,
    currencyPattern: true,
  },
};

/**
 * Loads the custom assets and hands them to the store. Never throws: without custom assets the shop
 * still works, so a failing request must not break the page.
 * @returns true when assets were stored, false otherwise
 */
export async function loadCustomAssets(
  getInit: GetInitForAssets,
  setInitialData: (assets: Asset[]) => void,
): Promise<boolean> {
  try {
    const result = await getInit(CUSTOM_ASSETS_ONLY);
    if (!result?.data) {
      return false;
    }
    setInitialData(result.data.customAssets || []);
    return true;
  } catch (error) {
    console.error('Error loading custom assets:', error);
    return false;
  }
}
