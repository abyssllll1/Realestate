import { flushSync } from 'react-dom';

/**
 * Applies a state change inside a browser view transition, so screens
 * cross-fade and a shared element can morph between them. Browsers without
 * the API, and people who prefer reduced motion, get an instant change.
 */
export function withViewTransition(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

/** Tags the clicked listing photo as the element that grows into the detail cover. */
export function markSharedCover(node: HTMLElement | null | undefined) {
  if (node) node.style.viewTransitionName = 'property-cover';
}
