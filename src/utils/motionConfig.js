export function isMobilePerfDevice() {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 880 || Boolean(window.matchMedia?.('(pointer: coarse)').matches)
}

export function blurProps(mobilePerf, px) {
  return mobilePerf ? {} : { filter: `blur(${px}px)` }
}
