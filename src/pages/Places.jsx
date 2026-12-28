import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Poster from '../components/Poster.jsx'
import { Empty, Loading, LoadError } from '../components/States.jsx'
import { SEASONS, isPastEvent, usePlaces } from '../lib/places.js'
import { useLang } from '../lib/i18n.jsx'

const ALL = 'الكل'
// المؤكد أولاً، ثم غير محدد الموسم، ثم اللي يحتاج تأكيد، والمنتهي آخر شي.
const rank = (p) => (isPastEvent(p) ? 4 : p.needsCheck ? 3 : !p.seasons.length ? 2 : p.demoSeasons ? 1 : 0)


export default function Places() {
  const { tr, label } = useLang()
  const seasonText = (p) =>
    isPastEvent(p) ? tr('صيف 2026 · انتهت', 'Summer 2026 · ended') : p.needsCheck ? tr('يحتاج تأكيد', 'Needs checking')
      : `${p.seasons.map(label).join(tr('، ', ', ')) || tr('موسمه غير محدد', 'Season not set')}${p.demoSeasons ? tr(' · للعرض', ' · demo') : ''}`
  const { places, error } = usePlaces()
  // الموسم وطريقة العرض والمكان الحالي في الرابط، فتبقى عند الرجوع.
  const [params, setParams] = useSearchParams()
  const season = SEASONS.find((s) => s.name === params.get('season'))?.name ?? ALL
  const mosaic = params.get('view') === 'mosaic'
  const [current, setCurrent] = useState(0)
  const reel = useRef(null)

  const list = (places ?? [])
    .filter((p) => season === ALL || !p.seasons.length || p.seasons.includes(season))
    .sort((a, b) => rank(a) - rank(b))

  const update = (changes) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) value ? next.set(key, value) : next.delete(key)
    if ('season' in changes || 'view' in changes) setCurrent(0)
    setParams(next, { replace: true })
  }

  useEffect(() => {
    const box = reel.current
    if (!box) return
    // نرجع لنفس المكان اللي كان مفتوح.
    // عند تغيير اللغة نبقى على نفس الملصق.
    const at = box.querySelector(`[data-id="${params.get('at')}"]`) ?? box.querySelector(`[data-index="${current}"]`)
    box.scrollTop = at ? at.offsetTop : 0
    setCurrent(at ? Number(at.dataset.index) : 0)
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(Number(e.target.dataset.index))),
      { root: box, threshold: 0.6 },
    )
    box.querySelectorAll('[data-index]').forEach((el) => seen.observe(el))
    return () => seen.disconnect()
    // لا نعيد التمرير عند تغيّر «at» من داخل الصفحة.
  }, [places, season, mosaic])

  if (error) return <LoadError />
  if (!places) return <Loading />

  const open = (id) => update({ at: String(id) })

  return (
    <div className="flex h-[calc(100svh-9.5rem)] flex-col md:h-[calc(100svh-5.5rem)]">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-extrabold md:text-3xl">{tr('اكتشف عسير', 'Discover Aseer')}</h1>
        <button type="button" onClick={() => update({ view: mosaic ? '' : 'mosaic', at: '' })}
          aria-label={mosaic ? tr('عرض الملصقات', 'Poster view') : tr('عرض الفسيفساء', 'Mosaic view')}
          title={mosaic ? tr('عرض الملصقات', 'Poster view') : tr('عرض الفسيفساء', 'Mosaic view')}
          className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-juniper bg-white text-juniper transition-transform active:scale-90">
          <Icon name={mosaic ? 'poster' : 'mosaic'} />
        </button>
      </div>
      <div role="group" aria-label={tr('المواسم', 'Seasons')} className="mt-2 flex gap-2 overflow-x-auto pb-2">
        {[ALL, ...SEASONS.map((s) => s.name)].map((name) => (
          <button key={name} type="button" aria-pressed={name === season} onClick={() => update({ season: name === ALL ? '' : name, at: '' })}
            className={`min-h-11 flex-1 rounded-full text-sm font-semibold whitespace-nowrap ${name === season ? 'bg-juniper text-white' : 'bg-mist'}`}>
            {name === ALL ? tr('الكل', 'All') : label(name)}
          </button>
        ))}
      </div>

      {!list.length ? (
        <Empty icon="pin" title={tr('ما فيه أماكن', 'No places')}>{tr('جرّب موسماً ثانياً.', 'Try another season.')}</Empty>
      ) : mosaic ? (
        <ul key={season} className="grid min-h-0 flex-1 auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-2 overflow-y-auto rounded-3xl md:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.id} className={`mosaic-tile ${i % 7 === 0 ? 'col-span-2 row-span-2' : i % 7 === 4 ? 'row-span-2' : ''}`} style={{ '--n': i % 8 }}>
              <Link to={`/place/${p.id}`} className="group relative flex size-full items-end overflow-hidden rounded-2xl">
                <Poster place={p} className="transition-transform duration-500 group-hover:scale-110" />
                <span className="relative m-2 rounded-xl bg-white/95 px-2.5 py-1 text-sm leading-snug font-semibold">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative min-h-0 flex-1">
          <ul key={season} ref={reel} tabIndex={0} aria-label={tr('ملصقات الأماكن، مرّر للأسفل', 'Place posters, scroll down')}
            className="reel relative h-full snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-3xl">
            {list.map((p, i) => (
              <li key={p.id} data-id={p.id} data-index={i} className="h-full snap-start snap-always pb-2">
                <article className={`reel-slide relative flex h-full flex-col justify-end overflow-hidden rounded-3xl ${i === current ? 'is-current' : ''}`}>
                  <Poster place={p} />
                  <div className="reel-info relative m-3 rounded-2xl bg-white p-4 md:m-6 md:max-w-md">
                    <p className="text-sm text-muted">{[p.category, p.area].filter(Boolean).map(label).join(' · ')}</p>
                    <h2 className="text-2xl font-extrabold md:text-4xl">{p.name}</h2>
                    <p className="mt-1"><span className={`rounded-md px-2 text-xs ${isPastEvent(p) || p.needsCheck ? 'bg-[#fcebc4] text-[#6b4700]' : 'bg-mist'}`}>{seasonText(p)}</span></p>
                    <Link to={`/place/${p.id}`} onClick={() => open(p.id)} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-juniper font-semibold text-white">
                      <Icon name="pin" className="size-5" /> {tr('شوف المكان', 'View place')}
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p aria-hidden="true" dir="ltr" className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/95 px-3 py-1 font-head text-sm font-bold">
            {Math.min(current + 1, list.length)} / {list.length}
          </p>
        </div>
      )}
    </div>
  )
}
