import { isClassAllowed, parseClassIds } from '../utils/access';

const WHITELIST = [
  '/login',
  '/reset-password',
  '/set-new-password',
  '/account-pending',
  '/terms-and-conditions',
  '/legal-disclosure',
  '/privacy-policy',
];

function isWhitelisted(path: string): boolean {
  // Strip 2-letter locale prefix if present (e.g. /de/login -> /login)
  const normalized = path.replace(/^\/[a-z]{2}(\/|$)/, '/');
  return WHITELIST.some((p) => normalized === p || normalized.startsWith(p + '/'));
}

export default defineNuxtRouteMiddleware(async (to) => {
  if (isWhitelisted(to.path)) {
    return;
  }

  const { isAuthorized, user } = useCustomer();
  const { fetchSession } = useFetchSession();
  const localePath = useLocalizedPath();
  const blockedClassIds = parseClassIds(useRuntimeConfig().public.b2bBlockedClassIds as string);

  // Load the session only until a user is known. Re-fetching on every navigation doubled the
  // API calls and any failed request surfaced as "unknown error" toast to the customer.
  // Login and logout update the user state themselves.
  if (!user.value) {
    await fetchSession();
  }

  if (!isAuthorized.value) {
    return navigateTo({
      path: localePath('/login'),
      query: { redirect: to.fullPath },
    });
  }

  if (!isClassAllowed(user.value?.classId, blockedClassIds)) {
    return navigateTo(localePath('/account-pending'));
  }
});
