import type { MouseEvent, ReactNode } from 'react';
import { hashFor, type AppRoute, type AppStore } from '../state/app-store';

/**
 * A real anchor that navigates through the store.
 *
 * The href is always a genuine fragment URL, so the link is keyboard
 * reachable, copyable, and announces as a link. A plain left click navigates
 * through the store; modified clicks keep the browser's own behaviour (new
 * tab, window, download) instead of being swallowed.
 */
export function AppLink({
  to,
  store,
  children,
  className,
  ariaLabel,
  ariaDescribedBy,
}: {
  to: AppRoute;
  store: AppStore;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    store.navigate(to);
  };

  return (
    <a
      href={hashFor(to)}
      className={className ?? 'app-link'}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
