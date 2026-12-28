import { useEffect, useMemo, useState } from 'react'
import NAMES_EN from '../data/names.en.json'
import { useLang } from './i18n.jsx'

// بيانات تصورية بطلب صاحب المشروع: تعتمد كل الأماكن وتفترض المواسم والطابع.
// الملف الأصلي zahab-places.json ما يتغير. للرجوع له اجعل DEMO = false.
const DEMO = true

function withDemo(places, demo) {
  if (!DEMO) return places
  return places.map((p) => ({ ...p, ...demo[p.id], needsCheck: false, demoSeasons: Boolean(demo[p.id]?.seasons) }))
}

export const SEASONS = [
  { name: 'صيف', the: 'الصيف', icon: 'summer', active: 'border-juniper bg-mist shadow-[inset_0_-4px_0_var(--color-juniper)]' },
  { name: 'خريف', the: 'الخريف', icon: 'autumn', active: 'border-[#8d7fbd] bg-[#efecf8] shadow-[inset_0_-4px_0_#8d7fbd]' },
  { name: 'شتاء', the: 'الشتاء', icon: 'winter', active: 'border-ink bg-[#dde4e2] shadow-[inset_0_-4px_0_var(--color-ink)]' },
  { name: 'ربيع', the: 'الربيع', icon: 'spring', active: 'border-lilac bg-[#f4f2fa] shadow-[inset_0_-4px_0_var(--color-lilac)]' },
]

const ICONS = { تراث: 'heritage', 'ثقافة وفنون': 'heritage', متحف: 'heritage', طبيعة: 'nature', مزرعة: 'spring', مقهى: 'cafe', 'مطعم شعبي': 'cafe', سوق: 'market', تجربة: 'bag', 'فعالية موسمية': 'summer' }
export const categoryIcon = (p) => ICONS[p.category] ?? 'pin'

export const isPastEvent = (p) => p.category === 'فعالية موسمية' && p.source === 'visitsaudi-2026'

// الملف يُحمَّل منفصلاً، فتظهر حالتا التحميل والخطأ بشكل حقيقي.
export function usePlaces() {
  const [state, setState] = useState({ places: null, error: false })
  useEffect(() => {
    Promise.all([import('../../zahab-places.json'), import('../data/demo.json')])
      .then(([data, demo]) => setState({ places: withDemo(data.default.places, demo.default), error: false }))
      .catch(() => setState({ places: null, error: true }))
  }, [])
  const { lang } = useLang()
  // الاسم فقط يتغير مع اللغة، ونحتفظ بالعربي للبحث في الخرائط.
  const places = useMemo(
    () => state.places?.map((p) => ({ ...p, nameAr: p.name, name: lang === 'en' ? NAMES_EN[p.id] ?? p.name : p.name })) ?? null,
    [state.places, lang],
  )
  return { places, error: state.error }
}
