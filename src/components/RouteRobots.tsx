import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PUBLIC_PATH_SET } from '../seo/publicPaths';

/**
 * Private routes share one app shell. The shell is noindex in the raw HTML.
 * This keeps that tag in place if the signed-in app changes route without a
 * full page load, and removes it on the public homepage (the dashboard uses
 * the same URL, which must stay indexable for signed-out visitors).
 */
export function RouteRobots() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const indexable = PUBLIC_PATH_SET.has(path);
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');

    if (indexable) {
      if (meta && /noindex/i.test(meta.getAttribute('content') ?? '')) {
        meta.remove();
      }
      return;
    }

    const tag = meta ?? document.createElement('meta');
    tag.setAttribute('name', 'robots');
    tag.setAttribute('content', 'noindex, nofollow');
    if (!meta) document.head.appendChild(tag);
  }, [pathname]);

  return null;
}
