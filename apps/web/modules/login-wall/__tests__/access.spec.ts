import { describe, expect, it } from 'vitest';
import { DEFAULT_BLOCKED_CLASS_IDS, isClassAllowed, parseClassIds } from '../runtime/utils/access';

describe('login-wall access', () => {
  it('parses the default blocked classes', () => {
    expect(parseClassIds(DEFAULT_BLOCKED_CLASS_IDS)).toEqual([1, 3]);
  });

  it('ignores blanks, spaces and invalid entries', () => {
    expect(parseClassIds(' 1, ,3,abc,0,-2,4.5 ')).toEqual([1, 3]);
    expect(parseClassIds('')).toEqual([]);
    expect(parseClassIds(undefined)).toEqual([]);
  });

  it('blocks the configured classes', () => {
    expect(isClassAllowed(1, [1, 3])).toBe(false);
    expect(isClassAllowed(3, [1, 3])).toBe(false);
  });

  it('allows every other class, including new B2B customer classes', () => {
    for (const classId of [2, 4, 5, 6, 14, 15, 99]) {
      expect(isClassAllowed(classId, [1, 3])).toBe(true);
    }
  });

  it('blocks contacts without a class', () => {
    expect(isClassAllowed(0, [1, 3])).toBe(false);
    expect(isClassAllowed(null, [1, 3])).toBe(false);
    expect(isClassAllowed(undefined, [1, 3])).toBe(false);
  });
});
