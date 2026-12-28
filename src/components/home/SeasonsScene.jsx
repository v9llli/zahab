import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon.jsx'
import { SEASONS } from '../../lib/places.js'
import { reducedMotion, useScrollProgress } from '../../lib/scroll.js'
import { useLang } from '../../lib/i18n.jsx'

const THEMES = ['bg-mist text-ink', 'bg-lilac text-ink', 'bg-deep text-white', 'bg-gypsum text-ink']
const LAST = SEASONS.length - 1

// كل موسم ينكشف من «نقطة» الشعار وهي تكبر فوق الموسم اللي قبله.
export default function SeasonsScene({ places }) {
  const { tr, label, lang } = useLang()
  const [current, setCurrent] = useState(0)
  const ref = useScrollProgress({ onProgress: (p) => setCurrent(Math.round(p * LAST)) })

  function go(i, behavior = 'smooth') {
    if (reducedMotion()) return
    const { top, height } = ref.current.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + top + ((height - window.innerHeight) * i) / LAST, behavior })
  }

  return (
    <section ref={ref} aria-label={tr('مواسم عسير', 'Aseer seasons')} className="seasons relative h-[400vh]">
      <div className="seasons-stage sticky top-0 h-svh overflow-clip">
        {SEASONS.map((season, i) => {
          const list = places.filter((p) => p.seasons.includes(season.name))
          return (
            <article key={season.name} style={{ '--i': i }} onFocus={(e) => e.target.matches(':focus-visible') && go(i, 'instant')}
              className={`season-layer absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 pt-16 pb-20 text-center md:pb-0 ${THEMES[i]}`}>
              <Icon name={season.icon} className="season-art absolute top-1/2 left-1/2 size-[130vw] -translate-1/2 opacity-10 md:size-[90svh]" />
              <p className="season-rise relative font-head text-sm font-medium">{tr(`${list.length} مكان ينتظرك`, `${list.length} places waiting`)}</p>
              <h2 className={`season-word relative leading-tight font-extrabold ${lang === 'en' ? 'text-7xl md:text-[11rem]' : 'text-8xl md:text-[13rem]'}`}>{label(season.name)}</h2>
              <ul className="relative mt-4 grid w-full max-w-3xl gap-2 md:grid-cols-3">
                {list.slice(0, 3).map((p, n) => (
                  <li key={p.id} className="season-rise" style={{ '--n': n + 1 }}>
                    <Link to={`/place/${p.id}`} className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-white px-4 py-2 font-semibold text-ink shadow-lg shadow-ink/10 transition-transform hover:-translate-y-1 active:scale-95">
                      <Icon name={season.icon} className="size-5 text-juniper" />
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}

        <div role="group" aria-label={tr('اختر الموسم', 'Choose a season')} className={`season-dots absolute inset-x-0 top-4 z-10 flex justify-center gap-2 ${current === 2 ? 'text-white' : 'text-ink'}`}>
          {SEASONS.map((season, i) => (
            <button key={season.name} type="button" onClick={() => go(i)} aria-current={i === current}
              className={`min-h-11 rounded-full border-[1.5px] border-current px-4 text-sm font-semibold transition-all ${i === current ? 'bg-white text-ink' : 'opacity-70'}`}>
              {label(season.name)}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
