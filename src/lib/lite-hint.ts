import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

// Lite as the server can see it: perf.ts mirrors the mode into a cookie, so the hub's HTML can name the small
// files directly instead of sending the full ones first
export const LITE_COOKIE = 'kx_lite'

export const liteHint = createIsomorphicFn()
  .server(() => getCookie(LITE_COOKIE) === '1')
  .client(() => document.documentElement.classList.contains('kx-lite'))

/** Small copy of a local picture: `/tiles/x.webp?v=1` becomes `/tiles/x-<w>.webp?v=1`. */
export const smallSrc = (src: string, w: number) => (src.startsWith('/') ? src.replace(/\.webp(\?.*)?$/, `-${w}.webp$1`) : src)
