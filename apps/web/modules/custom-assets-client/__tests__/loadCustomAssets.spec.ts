import { describe, expect, it, vi } from 'vitest';
import type { Asset } from '@plentymarkets/shop-api';
import { CUSTOM_ASSETS_ONLY, loadCustomAssets } from '../runtime/utils/loadCustomAssets';

const asset = { id: '1', type: 'javascript', name: 'Snippet', content: 'x' } as unknown as Asset;

describe('loadCustomAssets', () => {
  it('should request only the custom assets', async () => {
    const getInit = vi.fn().mockResolvedValue({ data: { customAssets: [asset] } });
    await loadCustomAssets(getInit, vi.fn());
    expect(getInit).toHaveBeenCalledWith(CUSTOM_ASSETS_ONLY);
    expect(CUSTOM_ASSETS_ONLY.exclude).not.toHaveProperty('customAssets');
  });

  it('should store the loaded assets', async () => {
    const setInitialData = vi.fn();
    const ok = await loadCustomAssets(vi.fn().mockResolvedValue({ data: { customAssets: [asset] } }), setInitialData);
    expect(ok).toBe(true);
    expect(setInitialData).toHaveBeenCalledWith([asset]);
  });

  it('should store an empty list when the backend has no assets', async () => {
    const setInitialData = vi.fn();
    await loadCustomAssets(vi.fn().mockResolvedValue({ data: { customAssets: null } }), setInitialData);
    expect(setInitialData).toHaveBeenCalledWith([]);
  });

  it('should leave the store untouched when the response has no data', async () => {
    const setInitialData = vi.fn();
    const ok = await loadCustomAssets(vi.fn().mockResolvedValue({ data: null }), setInitialData);
    expect(ok).toBe(false);
    expect(setInitialData).not.toHaveBeenCalled();
  });

  it('should not throw when the request fails', async () => {
    const setInitialData = vi.fn();
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const ok = await loadCustomAssets(vi.fn().mockRejectedValue(new Error('offline')), setInitialData);
    expect(ok).toBe(false);
    expect(setInitialData).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
