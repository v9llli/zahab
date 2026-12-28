// توصيات بفلترة بسيطة: موسم وطابع، بدون تكرار مكان.
import { isPastEvent } from './places.js'

export const STYLES = ['تراثية', 'عصرية', 'مختلطة']
export const BUDGETS = ['اقتصادية', 'متوسطة', 'مريحة']
export const DAYS = [1, 2, 3, 4, 5]
export const DEFAULT_ANSWERS = { season: 'صيف', style: 'مختلطة', days: 2, budget: 'متوسطة' }

export const SLOTS = [
  { key: 'morning', label: 'صباح', categories: ['تراث', 'طبيعة', 'ثقافة وفنون', 'متحف', 'مزرعة'], fallback: 'مقهى' },
  { key: 'noon', label: 'ظهر', categories: ['مطعم شعبي', 'سوق', 'تجربة', 'ثقافة وفنون', 'تراث', 'طبيعة'], fallback: 'مقهى' },
  { key: 'evening', label: 'مساء', categories: ['مقهى'] },
]

export const fits = (p, { season, style }) =>
  !p.needsCheck && !isPastEvent(p) &&
  (!p.seasons.length || p.seasons.includes(season)) &&
  (style === 'مختلطة' || !p.style || p.style === style)

export function buildPlan(places, answers) {
  const used = new Set()
  const pool = places.filter((p) => fits(p, answers))
  return Array.from({ length: answers.days }, (_, day) => {
    let area = null
    return SLOTS.map(({ categories, fallback }) => {
      // ندوّر ترتيب الفئات كل يوم عشان تتنوع الأيام.
      const shift = day % categories.length
      const order = [...categories.slice(shift), ...categories.slice(0, shift)]
      if (fallback) order.push(fallback)
      const best = pool
        .filter((p) => order.includes(p.category) && !used.has(p.id))
        .sort((a, b) =>
          // البديل آخر خيار، ثم المعروف موسمه من المصدر، ثم نفس منطقة اليوم، ثم ترتيب الفئة.
          Number(a.category === fallback) - Number(b.category === fallback) ||
          Number(isSourced(b, answers)) - Number(isSourced(a, answers)) ||
          Number(!!area && b.area === area) - Number(!!area && a.area === area) ||
          order.indexOf(a.category) - order.indexOf(b.category))[0]
      if (!best) return null
      used.add(best.id)
      area ??= best.area
      return best.id
    })
  })
}

const isSourced = (p, { season }) => !p.demoSeasons && p.seasons.includes(season)

// أسعار للعرض فقط: ما عندنا أسعار حقيقية.
const PRICES = {
  اقتصادية: { مقهى: 20, 'مطعم شعبي': 40, other: 0 },
  متوسطة: { مقهى: 35, 'مطعم شعبي': 70, other: 20 },
  مريحة: { مقهى: 60, 'مطعم شعبي': 120, other: 50 },
}
export const price = (place, budget) => (place ? (PRICES[budget]?.[place.category] ?? PRICES[budget]?.other ?? 0) : 0)

// البدائل لخانة: تناسب الاختيارات وما هي موجودة في الخطة.
export function alternatives(places, { answers, days }, slot) {
  const { categories, fallback } = SLOTS[slot]
  const used = new Set(days.flat())
  return places
    .filter((p) => fits(p, answers) && !used.has(p.id) && (categories.includes(p.category) || p.category === fallback))
    .sort((a, b) => Number(a.category === fallback) - Number(b.category === fallback))
}
