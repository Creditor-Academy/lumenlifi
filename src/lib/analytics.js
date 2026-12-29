/**
 * Push a named event onto the GTM dataLayer. No-ops on the server.
 * Callers must pass only non-personal params (no name, email, or phone).
 */
export function pushEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
}

/**
 * True only on the public address, so local and preview builds never add
 * the team's own visits to Clarity or the Meta pixel.
 */
export function isLiveSite() {
  return typeof window !== 'undefined' && /^(www\.)?lifilumen\.com$/.test(window.location.hostname);
}

/**
 * Run `load` once: on the first scroll, click or key press, or after 5 seconds.
 * Returns a clean-up function.
 */
export function loadWhenIdle(load) {
  let done = false;
  const events = ['scroll', 'click', 'keydown'];
  let timer;
  const stop = () => {
    window.clearTimeout(timer);
    events.forEach((name) => window.removeEventListener(name, run));
  };
  function run() {
    if (done) return;
    done = true;
    stop();
    load();
  }
  events.forEach((name) => window.addEventListener(name, run, { passive: true }));
  timer = window.setTimeout(run, 5000);
  return stop;
}
