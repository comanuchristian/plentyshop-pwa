/**
 * Safe mode is off unless the environment switches it on explicitly with "true" (same rule as
 * settings.config). Snippets were reviewed in the editor on 14.12.2026; set
 * NUXT_PUBLIC_CUSTOM_ASSETS_SAFE_MODE=true to stop all custom scripts, styles and meta tags again.
 */
export function resolveSafeModeDefault(envValue: string | undefined): boolean {
  return envValue?.trim().toLowerCase() === 'true';
}
