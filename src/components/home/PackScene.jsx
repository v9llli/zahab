import { useState } from 'react'
import Icon from '../Icon.jsx'
import { ZAY } from '../Logo.jsx'
import { categoryIcon } from '../../lib/places.js'
import { reducedMotion, useScrollProgress } from '../../lib/scroll.js'
import { useLang } from '../../lib/i18n.jsx'

// موضع كل بطاقة حول الشنطة: [أفقي، رأسي، ميلان]
const SPOTS = [[1, -0.9, 6], [-1, -0.75, -7], [1.05, 0.05, -5], [-1.05, 0.2, 8], [0.85, 0.95, 4], [-0.85, 1.05, -4]]
const start = (i) => 0.1 + i * 0.11

export default function PackScene({ places }) {
  const { tr } = useLang()
  const [scrolled, setScrolled] = useState(0) // عدد اللي دخل بالتمرير
  const [tapped, setTapped] = useState([]) // اللي حزمه المستخدم بلمسة
  const [bursts, setBursts] = useState([])
  const [wobble, setWobble] = useState(0)
  const ref = useScrollProgress({ onProgress: (p) => setScrolled(places.filter((_, i) => p >= start(i) + 0.15).length) })

  const isPacked = (place, i) => i < scrolled || tapped.includes(place.id)
  const packed = places.filter(isPacked).length
  const done = places.length > 0 && packed === places.length

  // الشنطة والبطاقات تميل مع المؤشر أو الإصبع.
  function tilt(e) {
    if (reducedMotion()) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    e.currentTarget.style.setProperty('--my', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
  }
  const rest = (e) => {
    e.currentTarget.style.setProperty('--mx', 0)
    e.currentTarget.style.setProperty('--my', 0)
  }
  // كل لمسة تنثر نقاطاً مكانها.
  function burst(e) {
    if (reducedMotion()) return
    const box = e.currentTarget.getBoundingClientRect()
    setBursts((all) => [...all.slice(-4), { id: e.timeStamp, x: e.clientX - box.left, y: e.clientY - box.top }])
  }

  return (
    <section ref={ref} className="pack relative h-[340vh] bg-juniper text-white">
      <div onPointerMove={tilt} onPointerLeave={rest} onPointerUp={(e) => e.pointerType !== 'mouse' && rest(e)} onPointerDown={burst}
        className={`pack-stage sticky top-0 flex h-svh touch-pan-y flex-col items-center overflow-hidden px-4 pt-20 pb-24 select-none md:pb-8 ${done ? 'is-done' : ''} ${tapped.length ? 'is-touched' : ''}`}>
        <div aria-hidden="true" className="pack-glow" />
        <h1 key={done} className="pack-title relative text-center text-4xl font-extrabold md:text-6xl">
          {done ? tr('زهابك جاهز', 'Your bag is ready') : tr('جهّز زهابك', 'Pack your Zahab')}
        </h1>
        <p className="relative mt-2 text-center text-lg opacity-90">
          {done ? tr('باقي نرتّبه لك على أيامك.', 'Now let us arrange it across your days.') : tr('مرّر، أو المس أي مكان واحزمه بنفسك.', 'Scroll, or tap a place to pack it yourself.')}
        </p>

        <div className="relative grid w-full flex-1 place-items-center">
          <div key={wobble} onClick={() => !reducedMotion() && setWobble((n) => n + 1)} aria-hidden="true" className={`case-wrap ${wobble ? 'is-wobbling' : ''}`}>
            <div className="case">
              <i className="case-handle" />
              <i className="case-wheel right-[14%]" />
              <i className="case-wheel left-[14%]" />
              <div className="case-inside">
                <span className="case-shine" />
              </div>
              <div className="case-lid">
                <div className="case-lining" />
                <div className="case-front">
                  <svg viewBox="20 24 80 84" className="size-full">
                    <g transform="translate(24 30) scale(.6)">
                      <path d={ZAY} pathLength="1" className="pack-route" />
                    </g>
                    <circle cx="73.2" cy="40.8" r="7.2" className="pack-dot fill-lilac" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <ul aria-label={tr('احزم أماكن عسير', 'Pack places in Aseer')}>
            {places.map((place, i) => {
              const inside = isPacked(place, i)
              return (
                <li key={place.id} className="pack-card" style={{ '--x': SPOTS[i][0], '--y': SPOTS[i][1], '--r': `${SPOTS[i][2]}deg`, '--s': start(i), '--d': 0.5 + (i % 3) * 0.45, ...(inside && { '--t': 1 }) }}>
                  <button type="button" disabled={inside} onClick={() => setTapped((all) => [...all, place.id])} aria-label={`${tr('احزم', 'Pack')} ${place.name}`}
                    className="pack-chip" style={{ animationDelay: `${i * -0.6}s` }}>
                    <Icon name={categoryIcon(place)} className="size-5 text-juniper" />
                    <span className="line-clamp-2">{place.name}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <p role="status" className="relative z-10 mb-3 font-head text-sm">
          <b key={packed} className="pack-count text-2xl text-lilac">{packed}</b> / {places.length} {tr('في زهابك', 'in your bag')}
        </p>
        <p aria-hidden="true" className="scroll-hint relative z-10 text-sm opacity-80">{tr('مرّر للأسفل ↓', 'Scroll down ↓')}</p>

        {bursts.map((b) => (
          <span key={b.id} aria-hidden="true" className="burst" style={{ left: b.x, top: b.y }} onAnimationEnd={(e) => e.target === e.currentTarget.lastChild && setBursts((all) => all.filter((x) => x.id !== b.id))}>
            {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--a': `${i * 45}deg` }} />)}
          </span>
        ))}
      </div>
    </section>
  )
}
