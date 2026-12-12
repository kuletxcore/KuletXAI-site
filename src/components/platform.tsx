/**
 * Platform marks styled after the PS5's chip beside a game's name: an outlined chip holding the platform's
 * white logo, plus icons for the tabs and buttons.
 */
export type Platform = 'isk' | 'kage' | 'trimz' | 'youtube'

const NAME: Record<Platform, string> = { isk: 'IsekaiZero', kage: 'KageSekai', trimz: 'Trimz', youtube: 'YouTube' }

/** Outlined chip with the platform's logotype (YouTube keeps a text label). */
export function PlatformChip({ platform }: { platform: Platform }) {
  return (
    <span className={`ps5-chip ps5-chip-${platform}`} title={NAME[platform]}>
      {platform === 'isk' ? (
        <img src="/brand/isk-wordmark-360.webp" alt="IsekaiZero" width={360} height={55} decoding="async" />
      ) : platform === 'kage' ? (
        <img src="/brand/kage-wordmark.webp" alt="KageSekai" width={219} height={72} decoding="async" />
      ) : platform === 'trimz' ? (
        <img
          src="/brand/trimz-wordmark-320.webp"
          srcSet="/brand/trimz-wordmark-320.webp 320w, /brand/trimz-wordmark-640.webp 640w"
          sizes="48px"
          alt="Trimz"
          width={320}
          height={54}
          decoding="async"
        />
      ) : (
        <>
          <YouTubeGlyph />
          <span>YouTube</span>
        </>
      )}
    </span>
  )
}

const ICON: Record<Exclude<Platform, 'youtube'>, { src: string; w: number; h: number }> = {
  isk: { src: '/brand/isk-icon-64.webp', w: 72, h: 64 },
  kage: { src: '/brand/kage-icon-64.webp', w: 64, h: 64 }, // Mitsuki, from the KageSekai splash
  trimz: { src: '/brand/trimz-mark-64.webp', w: 56, h: 24 },
}

/** Square-ish app icon, sized by the surrounding font (1em tall by default).
 *  `glow` is the blue-glow geometric T, used only on the Trimz Series tab. */
export function PlatformIcon({ platform, className = '', glow = false }: { platform: Platform; className?: string; glow?: boolean }) {
  if (platform === 'youtube') return <YouTubeGlyph className={`ps5-picon ${className}`} />
  if (platform === 'trimz' && glow) {
    return <img src="/brand/trimz-mark-glow-64.webp" alt="" aria-hidden width={128} height={64} decoding="async" className={`ps5-picon ${className}`} />
  }
  const { src, w, h } = ICON[platform]
  return <img src={src} alt="" aria-hidden width={w} height={h} decoding="async" className={`ps5-picon ${className}`} />
}

function YouTubeGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden className={className}>
      <rect width="28" height="20" rx="5.5" fill="#ff0033" />
      <path d="M11.2 5.6v8.8l7.4-4.4z" fill="#fff" />
    </svg>
  )
}
