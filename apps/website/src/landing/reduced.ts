export function isReduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.search.includes('static')
}

/** Before paint. Marks reduced motion only. Does not set a theme. */
export const reducedBoot =
  "var rm=matchMedia('(prefers-reduced-motion: reduce)').matches||location.search.indexOf('static')!==-1;if(rm){document.body.classList.remove('loading');document.documentElement.classList.add('rm');}"

export function isTouch(): boolean {
  return window.matchMedia('(hover: none)').matches
}
