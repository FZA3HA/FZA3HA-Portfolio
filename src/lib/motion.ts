const QUERY = '(prefers-reduced-motion: reduce)';

/** OS/browser preference. */
export function systemReducedMotion(): boolean {
  return window.matchMedia(QUERY).matches;
}

/**
 * Explicit override for QA and for visitors who want to force the calm
 * experience: `?motion=reduce` on any route.
 */
export function forcedReducedMotion(): boolean {
  return new URLSearchParams(window.location.search).get('motion') === 'reduce';
}

export function reducedMotion(): boolean {
  return systemReducedMotion() || forcedReducedMotion();
}

/** Mirrors the override onto <html> so the CSS motion rules apply too. */
export function applyMotionOverride(): void {
  if (forcedReducedMotion()) document.documentElement.dataset.motion = 'reduce';
}

export const motionQuery = QUERY;
