/**
 * Push a named event onto the GTM dataLayer. No-ops on the server.
 * Callers must pass only non-personal params (no name, email, or phone).
 */
export function pushEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
}
