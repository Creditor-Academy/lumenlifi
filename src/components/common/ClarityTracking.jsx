import { useEffect } from 'react';
import { isLiveSite, loadWhenIdle } from '../../lib/analytics';

/**
 * Microsoft Clarity for the whole site. Mounted once from _app, so a visit that
 * starts on a blog or product page is counted too, not only one that starts on Home.
 */
export default function ClarityTracking() {
  useEffect(() => {
    if (!isLiveSite()) return undefined;
    return loadWhenIdle(() => {
      if (!window.clarity) {
        (function (c, l, a, r, i, t, y) {
          c[a] =
            c[a] ||
            function () {
              (c[a].q = c[a].q || []).push(arguments);
            };
          t = l.createElement(r);
          t.async = 1;
          t.src = 'https://www.clarity.ms/tag/' + i;
          y = l.getElementsByTagName(r)[0];
          y.parentNode.insertBefore(t, y);
        })(window, document, 'clarity', 'script', 'xmpy53son7');
      }
    });
  }, []);

  return null;
}
