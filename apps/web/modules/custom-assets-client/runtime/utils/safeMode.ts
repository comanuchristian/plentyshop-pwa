/**
 * Safe mode stays on unless the environment switches it off explicitly with "false".
 * The custom assets in the backend were never loaded by this shop (SSR is off), so they must not
 * run before mediaplan has reviewed them in the editor (12/2026).
 */
export function resolveSafeModeDefault(envValue: string | undefined): boolean {
  return envValue?.trim().toLowerCase() !== 'false';
}
