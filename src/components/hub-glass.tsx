import { Component, Suspense, lazy, useEffect, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { useLite } from '#/lib/perf'
import { useStill } from '#/lib/still'
import { useDark } from '#/lib/dark'

// Liquid glass (glisse) on the hub's info card and action buttons, full mode only. On the selected tile it cost a frame in twenty on a slow phone, so the tile keeps its CSS frame.
// Lite, Pause motion and reduced motion never load it; the CSS blur stays as the fallback.

const Glass = lazy(() => import('glisse').then((m) => ({ default: m.Glass })))

const REDUCE = '(prefers-reduced-motion: reduce)'
const subscribeReduce = (cb: () => void) => {
  const q = window.matchMedia(REDUCE)
  q.addEventListener('change', cb)
  return () => q.removeEventListener('change', cb)
}
const useReduced = () => useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE).matches, () => true)

// Glass over a scrolling dialog cost a frame in six on a slow phone, so there it waits for a mouse-driven screen
const FINE = '(hover: hover) and (pointer: fine)'
const subscribeFine = (cb: () => void) => {
  const q = window.matchMedia(FINE)
  q.addEventListener('change', cb)
  return () => q.removeEventListener('change', cb)
}
const useFine = () => useSyncExternalStore(subscribeFine, () => window.matchMedia(FINE).matches, () => false)

// The hub settles first (backdrop, ribbon, music); the glass arrives once the page is idle
let settled = false
const settleListeners = new Set<() => void>()
function useSettled() {
  const [on, setOn] = useState(settled)
  useEffect(() => {
    if (settled) return setOn(true)
    const done = () => setOn(true)
    settleListeners.add(done)
    if (settleListeners.size === 1) {
      const go = () => {
        settled = true
        settleListeners.forEach((l) => l())
        settleListeners.clear()
      }
      const t = window.setTimeout(() => ('requestIdleCallback' in window ? window.requestIdleCallback(go, { timeout: 2000 }) : go()), 1200)
      return () => {
        settleListeners.delete(done)
        clearTimeout(t)
      }
    }
    return () => {
      settleListeners.delete(done)
    }
  }, [])
  return on
}

/** A failed import or a throw inside the glass leaves the CSS fallback in place. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function GlassLayer({ kind = 'panel', fineOnly = false }: { kind?: 'panel' | 'cta' | 'button' | 'dark'; fineOnly?: boolean }) {
  const lite = useLite()
  const still = useStill()
  const reduced = useReduced()
  const settled = useSettled()
  const fine = useFine()
  // Follows the Dark surfaces switch live, as the CSS glass does
  const dark = useDark()
  if (lite || still || reduced || !settled || (fineOnly && !fine)) return null
  return (
    <Quiet>
      <Suspense fallback={null}>
        <Glass variant={kind === 'button' ? 'clear' : 'regular'} data-theme={dark ? 'dark' : 'light'} aria-hidden className={`kx-glass-layer kx-glass-${kind}`} />
      </Suspense>
    </Quiet>
  )
}
