import { flushSync } from 'react-dom'
import { useLang } from '../lib/i18n.jsx'
import { reducedMotion } from '../lib/scroll.js'

// زر اللغة: نقطة ليلكية تنزلق بين «ع» و EN، ومن مكانها تنتشر الصفحة باللغة الثانية.
export default function LangToggle() {
  const { lang, setLang } = useLang()
  const en = lang === 'en'

  function toggle(e) {
    const next = en ? 'ar' : 'en'
    if (!document.startViewTransition || reducedMotion()) return setLang(next)
    const box = e.currentTarget.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty('--from-x', `${box.left + box.width / 2}px`)
    root.style.setProperty('--from-y', `${box.top + box.height / 2}px`)
    document.startViewTransition(() => {
      flushSync(() => setLang(next))
      root.dir = next === 'en' ? 'ltr' : 'rtl'
      root.lang = next
    })
  }

  return (
    <button type="button" dir="ltr" onClick={toggle} lang={en ? 'ar' : 'en'} aria-label={en ? 'التبديل إلى العربية' : 'Switch to English'}
      className={`lang-toggle ${en ? 'is-en' : ''}`}>
      <span aria-hidden="true" className="lang-blob" />
      <span aria-hidden="true" className="lang-face">ع</span>
      <span aria-hidden="true" className="lang-face">EN</span>
    </button>
  )
}
