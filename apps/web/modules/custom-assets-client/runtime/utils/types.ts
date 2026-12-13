import type { Asset, InitExcludeData } from '@plentymarkets/shop-api';

export interface CustomAssetsInitResult {
  data?: { customAssets?: Asset[] | null } | null;
}

export type GetInitForAssets = (params: InitExcludeData) => Promise<CustomAssetsInitResult | null | undefined>;
