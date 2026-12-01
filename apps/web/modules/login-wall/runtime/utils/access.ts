/**
 * Customer classes that must NOT enter the shop. Every B2B customer gets its own class in plenty,
 * so the wall blocks a short list instead of allowing one (classes 1 and 3, mediaplan 12/2026).
 */
export const DEFAULT_BLOCKED_CLASS_IDS = '1,3';

export function parseClassIds(value: string | undefined | null): number[] {
  return String(value ?? '')
    .split(',')
    .map((id) => Number(id.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);
}

/** A logged-in contact may enter when it has a class and that class is not blocked. */
export function isClassAllowed(classId: number | null | undefined, blockedClassIds: number[]): boolean {
  if (!classId || classId <= 0) {
    return false;
  }
  return !blockedClassIds.includes(classId);
}
