// Kept apart from boot-screen.tsx: the hub route's head imports this, and route options ship in the entry chunk,
// so importing the component file there pulled it and the motion library into every page's first load
export const SESSION_KEY = 'kx_boot_seen'
export const STING_SRC = '/sfx/ps5-continue.mp3'
export const STARTUP_SRC = '/sfx/ps5-startup.mp3'

/** Inline script for <head>. On a direct load it blacks the page out before first paint,
 * preloads the KX mark, and starts downloading both sounds so the press has them ready. */
export const BOOT_HEAD_SCRIPT = `try{if(typeof window.__kxBoot!=='boolean'){var n=performance.getEntriesByType('navigation')[0];window.__kxBoot=!sessionStorage.getItem('${SESSION_KEY}')&&!(n&&n.type==='reload');if(window.__kxBoot){document.documentElement.classList.add('kx-boot');window.__kxBootDirect=true;var l=document.createElement('link');l.rel='preload';l.as='image';l.href='/brand/kx-mark.webp';document.head.appendChild(l);if(localStorage.getItem('kx_sound')!=='off'){var b=window.__kxBootBytes={};['${STING_SRC}','${STARTUP_SRC}'].forEach(function(u){b[u]=fetch(u,{priority:'low'}).then(function(r){return r.ok?r.arrayBuffer():null}).catch(function(){return null})})}}}}catch(e){}`
