import { useSyncExternalStore } from 'react'

// Boot screen state without the screen itself, so the hub can ask about it without loading the motion library

export const SESSION_KEY = 'kx_boot_seen'
export const STING_SRC = '/sfx/ps5-continue.mp3'
export const STARTUP_SRC = '/sfx/ps5-startup.mp3'

export type BootMode = 'direct' | 'nav' | 'no'

/** Set once per page load so a hydration remount does not drop the direct-load screen. */
let bootMode: BootMode | null = null
export const setBootMode = (m: BootMode) => {
  bootMode = m
}

/** Inline script for <head>. On a direct load it blacks the page out before first paint,
 * preloads the KX mark, and starts downloading both sounds so the press has them ready. */
export const BOOT_HEAD_SCRIPT = `try{if(typeof window.__kxBoot!=='boolean'){var n=performance.getEntriesByType('navigation')[0];window.__kxBoot=!sessionStorage.getItem('${SESSION_KEY}')&&!(n&&n.type==='reload');if(window.__kxBoot){document.documentElement.classList.add('kx-boot');window.__kxBootDirect=true;var l=document.createElement('link');l.rel='preload';l.as='image';l.href='/brand/kx-mark.webp';document.head.appendChild(l);var w=document.createElement('link');w.rel='preload';w.as='image';w.href='/brand/kuletxai-1200.webp';document.head.appendChild(w);if(localStorage.getItem('kx_sound')!=='off'){var b=window.__kxBootBytes={};['${STING_SRC}','${STARTUP_SRC}'].forEach(function(u){b[u]=fetch(u,{priority:'low'}).then(function(r){return r.ok?r.arrayBuffer():null}).catch(function(){return null})})}}}}catch(e){}`

declare global {
  interface Window {
    __kxBoot?: boolean
    __kxBootDirect?: boolean
    __kxBootActive?: boolean
    __kxBootAudio?: HTMLAudioElement
    __kxBootHeard?: boolean
    __kxBootBytes?: Record<string, Promise<ArrayBuffer | null>>
    __kxStingT?: number // dev only: freeze the burst at this time (for frame checks)
    UnicornStudio?: {
      isInitialized?: boolean
      init?: () => Promise<unknown>
      unbindEvents?: () => void
      destroy?: () => void
    }
    __kxUnicorn?: Promise<unknown>
  }
}

const BOOT_EVENT = 'kxboot'

export function setBootActive(on: boolean) {
  if (!!window.__kxBootActive === on) return
  window.__kxBootActive = on
  window.dispatchEvent(new Event(BOOT_EVENT))
}

function onBootChange(cb: () => void) {
  window.addEventListener(BOOT_EVENT, cb)
  return () => window.removeEventListener(BOOT_EVENT, cb)
}

/** True while the start screen is up (or about to be, on a first visit), so heavy hub media can wait for it. */
export function useBootActive() {
  return useSyncExternalStore(
    onBootChange,
    () => !!window.__kxBootActive || bootPending(),
    () => false,
  )
}

/** A first visit before the start screen has mounted: the head script decided to show it. */
function bootPending() {
  if (bootMode) return false
  return window.__kxBoot === true
}

function decideBoot() {
  // Full page load: the head script already decided (first visit, not a reload)
  if (typeof window.__kxBoot === 'boolean') {
    const v = window.__kxBoot
    window.__kxBoot = false
    return v
  }
  // In-site navigation: once per session
  try {
    return !sessionStorage.getItem(SESSION_KEY)
  } catch {
    return false
  }
}

export function takeBoot(): BootMode {
  if (bootMode) return bootMode
  if (!decideBoot()) return (bootMode = 'no')
  const direct = window.__kxBootDirect === true
  window.__kxBootDirect = false
  return (bootMode = direct ? 'direct' : 'nav')
}


/** Whether this page could still show the start screen: not yet seen this session. */
export function bootPossible() {
  if (typeof window === 'undefined') return false
  if (window.__kxBoot === true || window.__kxBootActive) return true
  if (bootMode && bootMode !== 'no') return true
  try {
    return !sessionStorage.getItem(SESSION_KEY)
  } catch {
    return false
  }
}
