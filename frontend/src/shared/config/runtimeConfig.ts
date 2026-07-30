function normalizeBaseUrl(rawValue: string | undefined) {
  const fallback = import.meta.env.DEV ? 'http://localhost:8080' : window.location.origin;
  const value = rawValue?.trim() || fallback;

  try {
    return new URL(value, window.location.origin).toString().replace(/\/$/, '');
  } catch {
    throw new Error('VITE_API_BASE_URL không phải là một URL hợp lệ.');
  }
}

function positiveInteger(rawValue: string | undefined, fallback: number) {
  if (!rawValue) return fallback;
  const value = Number(rawValue);
  return Number.isInteger(value) && value > 0 ? value : fallback;
}

export const runtimeConfig = Object.freeze({
  apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL),
  apiTimeoutMs: positiveInteger(import.meta.env.VITE_API_TIMEOUT_MS, 15_000),
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || undefined,
});
