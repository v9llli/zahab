import { useEffect, useRef } from 'react'

const clamp = (n) => Math.min(1, Math.max(0, n))
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// يكتب تقدّم التمرير (0 إلى 1) في المتغيّر --p على العنصر، بدون إعادة رسم React.
// pinned: قسم طويل محتواه مثبّت. غير ذلك: التقدّم أثناء مرور القسم في الشاشة.
export function useScrollProgress({ pinned = true, onProgress } = {}) {
  const ref = useRef(null)
  const callback = useRef(onProgress)
  callback.current = onProgress

  useEffect(() => {
    const el = ref.current
    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = reducedMotion() ? 1 : clamp(pinned ? -top / Math.max(1, height - vh) : (vh * 0.75 - top) / height)
      el.style.setProperty('--p', p.toFixed(4))
      callback.current?.(p)
    }
    const schedule = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pinned])

  return ref
}
