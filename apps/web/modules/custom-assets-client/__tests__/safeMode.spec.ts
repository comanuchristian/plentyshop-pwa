import { describe, expect, it } from 'vitest';
import { resolveSafeModeDefault } from '../runtime/utils/safeMode';

describe('custom-assets-client safe mode default', () => {
  it.each([undefined, '', 'true', 'TRUE', '1', 'yes'])('should stay on for %s', (value) => {
    expect(resolveSafeModeDefault(value)).toBe(true);
  });

  it.each(['false', 'FALSE', ' false '])('should turn off only for an explicit %s', (value) => {
    expect(resolveSafeModeDefault(value)).toBe(false);
  });
});
