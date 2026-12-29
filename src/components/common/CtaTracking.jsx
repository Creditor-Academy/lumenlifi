import { useEffect } from 'react';
import { pushEvent } from '../../lib/analytics';
import { LAMP_PREORDER_URL } from '../../lib/preorder';

const TRACKED_HREF_PARTS = ['app.tilled.com', 'rzp.io', 'calendly.com', LAMP_PREORDER_URL.toLowerCase()];

function isTrackedCtaHref(href) {
  if (typeof href !== 'string') return false;
  const value = href.trim().toLowerCase();
  if (!value) return false;
  if (value.startsWith('mailto:')) return true;
  return TRACKED_HREF_PARTS.some((part) => value.includes(part));
}

/**
 * One document-level click listener for checkout, booking, and mailto links.
 * Mounted once from _app so pages do not need their own handlers.
 */
export default function CtaTracking() {
  useEffect(() => {
    const onClick = (event) => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      const anchor = target.closest('a[href]');
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      if (!isTrackedCtaHref(href)) return;

      const linkText = (anchor.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      pushEvent('cta_click', {
        link_url: href,
        link_text: linkText,
        page_path: window.location.pathname || '/',
      });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
