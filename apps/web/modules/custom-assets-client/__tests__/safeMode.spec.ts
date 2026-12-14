import { describe, expect, it } from 'vitest';
import { resolveSafeModeDefault } from '../runtime/utils/safeMode';

describe('custom-assets-client safe mode default', () => {
  it.each([undefined, '', 'false', 'FALSE', '0', 'no'])('should stay off for %s', (value) => {
    expect(resolveSafeModeDefault(value)).toBe(false);
  });

  it.each(['true', 'TRUE', ' true '])('should turn on only for an explicit %s', (value) => {
    expect(resolveSafeModeDefault(value)).toBe(true);
  });
});
