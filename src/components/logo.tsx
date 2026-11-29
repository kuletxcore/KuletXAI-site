// The wordmark on its own, so pages that need only the logo don't load the site chrome with it

export function Logo({ className = 'h-8', lazy = false, sizes = '240px' }: { className?: string; lazy?: boolean; sizes?: string }) {
  return <img src="/brand/kuletxai-480.webp" srcSet="/brand/kuletxai-480.webp 480w, /brand/kuletxai-720.webp 720w, /brand/kuletxai-1200.webp 1200w" sizes={sizes} alt="KuletXAI" width={480} height={165} loading={lazy ? 'lazy' : undefined} className={`w-auto ${className}`} />
}
