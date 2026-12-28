import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import Logo from '../Logo.jsx'
import { SLOTS } from '../../lib/planner.js'
import { useScrollProgress } from '../../lib/scroll.js'
import { useLang } from '../../lib/i18n.jsx'

export default function RouteScene({ stops }) {
  const { tr, label } = useLang()
  const path = useRef(null)
  const bag = useRef(null)
  // الشنطة تمشي على الخط مع التمرير.
  const ref = useScrollProgress({
    pinned: false,
    onProgress: (p) => {
      const line = path.current
      // الخط ينكشف حسب الارتفاع، فنبحث عن النقطة اللي ارتفاعها يساوي التقدّم.
      let low = 0
      let high = line.getTotalLength()
      for (let i = 0; i < 16; i++) {
        const mid = (low + high) / 2
        if (line.getPointAtLength(mid).y < p * 300) low = mid
        else high = mid
      }
      const point = line.getPointAtLength(low)
      bag.current.style.left = `${point.x}%`
      bag.current.style.top = `${point.y / 3}%`
    },
  })
  return (
    <section ref={ref} className="route mx-auto w-full max-w-3xl px-4 py-20">
      <h2 className="text-center text-3xl font-extrabold md:text-5xl">{tr('يومك، خط واحد', 'Your day, one line')}</h2>
      <p className="mt-2 text-center text-muted">{tr('صباح وظهر ومساء، مرتّبة حسب موسمك وذوقك.', 'Morning, noon and evening, arranged by your season and taste.')}</p>

      <div className="relative mt-10 h-[34rem]">
        <svg viewBox="0 0 100 300" preserveAspectRatio="none" className="route-line absolute inset-0 size-full" aria-hidden="true">
          <path ref={path} d="M50 0C90 30 90 70 50 90S10 150 50 165S90 220 50 250S45 285 50 300" fill="none" className="stroke-juniper" strokeWidth="10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span ref={bag} aria-hidden="true" className="pointer-events-none absolute z-10 grid size-14 -translate-1/2 place-items-center rounded-full bg-juniper text-white shadow-lg">
          <Logo className="size-9" />
        </span>
        <ol>
          {stops.map((place, i) => (
            <li key={place.id} className={`route-stop absolute z-20 w-[46%] ${i % 2 ? 'left-0' : 'right-0'}`} style={{ top: `${8 + i * 33}%`, '--s': 0.1 + i * 0.25 }}>
              <Link to={`/place/${place.id}`} className="block rounded-2xl border border-mist bg-white p-4 shadow-lg shadow-ink/5 hover:border-juniper">
                <span className="flex items-center gap-2 text-sm font-semibold text-juniper">
                  <Icon name={SLOTS[i].key} className="size-5" /> {label(SLOTS[i].label)}
                </span>
                <strong className="mt-1 block font-head">{place.name}</strong>
                <span className="block text-sm text-muted">{[place.category, place.area].filter(Boolean).map(label).join(' · ')}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4">
        <span className="route-end size-10 rounded-full bg-lilac" aria-hidden="true" />
        <Link to="/plan" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-juniper px-10 text-lg font-semibold text-white">
          <Icon name="route" /> {tr('ابدأ رسم خطة رحلتك', 'Start drawing your trip')}
        </Link>
      </div>
    </section>
  )
}
