import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Sheet from '../components/Sheet.jsx'
import NotFound from './NotFound.jsx'
import { Loading, LoadError } from '../components/States.jsx'
import { categoryIcon, isPastEvent, usePlaces } from '../lib/places.js'
import { DEFAULT_ANSWERS, SLOTS } from '../lib/planner.js'
import { isValidPlan, loadPlan, savePlan } from '../lib/storage.js'
import { demoText } from '../lib/demoText.js'
import { useLang } from '../lib/i18n.jsx'

const mapsUrl = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([p.nameAr, p.area, 'عسير'].filter(Boolean).join(' '))

// بدون خطة: نبدأ خطة من يوم واحد بموسم يناسب المكان.
const newPlan = (place) => ({
  answers: { ...DEFAULT_ANSWERS, days: 1, season: place.seasons[0] ?? DEFAULT_ANSWERS.season },
  days: [SLOTS.map(() => null)],
})

function DemoTag() {
  const { tr } = useLang()
  return <span className="rounded-md border border-dashed border-muted px-1.5 text-xs font-normal text-muted">{tr('للعرض', 'demo')}</span>
}

export default function Place() {
  const { id } = useParams()
  // المفتاح يصفّر حالة الصفحة إذا تغيّر المكان.
  return <Details key={id} id={Number(id)} />
}

function Details({ id }) {
  const { tr, label, lang } = useLang()
  const { places, error } = usePlaces()
  const navigate = useNavigate()
  const location = useLocation()
  const [plan, setPlan] = useState(() => {
    const saved = loadPlan()
    return isValidPlan(saved) ? saved : null
  })
  const [choosing, setChoosing] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)

  if (error) return <LoadError />
  if (!places) return <Loading />
  const place = places.find((p) => p.id === id)
  if (!place) return <NotFound title={tr('ما لقينا هذا المكان', 'We could not find this place')} />

  const byId = new Map(places.map((p) => [p.id, p]))
  const { description, tip } = demoText(place.category, lang)
  const target = plan ?? newPlan(place)
  const day = plan?.days.findIndex((d) => d.includes(place.id)) ?? -1
  const inPlan = day >= 0
  const blocked = place.needsCheck ? tr('يحتاج تأكيد قبل ما يدخل خطتك.', 'Needs checking before it can join your plan.') : isPastEvent(place) ? tr('فعالية صيف 2026 وانتهت.', 'A summer 2026 event that has ended.') : null
  const offSeason = place.seasons.length > 0 && !place.seasons.includes(target.answers.season)

  function add(d, slot) {
    const next = { ...target, days: target.days.map((ids, i) => (i === d ? SLOTS.map((_, s) => (s === slot ? place.id : ids[s] ?? null)) : ids)) }
    setPlan(next)
    setSaveFailed(!savePlan(next))
    setChoosing(false)
  }

  return (
    <article className="mx-auto max-w-2xl">
      <button onClick={() => (location.key === 'default' ? navigate('/') : navigate(-1))} className="mb-2 min-h-11 font-semibold text-juniper">{tr('→ رجوع', '← Back')}</button>

      <div className="grid h-52 place-content-center justify-items-center rounded-3xl bg-[repeating-linear-gradient(135deg,#e3ebe6_0_8px,#eef2ef_8px_16px)] text-sm text-juniper md:h-72">
        <Icon name={categoryIcon(place)} className="size-10" />
        {tr('صورة مؤقتة', 'No photo')}
      </div>

      <h1 className="mt-4 text-2xl font-bold">{place.name}</h1>
      <p className="text-muted">{[place.category, place.area, place.style].filter(Boolean).map(label).join(' · ')}</p>
      <p className="mt-1 flex flex-wrap gap-1 text-xs">
        {place.needsCheck && <span className="rounded-md bg-[#fcebc4] px-2 text-[#6b4700]">{tr('يحتاج تأكيد', 'Needs checking')}</span>}
        {isPastEvent(place)
          ? <span className="rounded-md bg-[#fcebc4] px-2 text-[#6b4700]">{tr('صيف 2026 · انتهت', 'Summer 2026 · ended')}</span>
          : <span className="rounded-md bg-mist px-2">{place.seasons.map(label).join(tr('، ', ', ')) || tr('موسمه غير محدد', 'Season not set')}{place.demoSeasons && tr(' · للعرض', ' · demo')}</span>}
      </p>

      <h2 className="mt-5 font-bold">{tr('عن المكان', 'About')} <DemoTag /></h2>
      <p>{description}</p>

      <section className="mt-4 rounded-2xl border border-lilac bg-[#f0edf8] p-4">
        <h2 className="font-bold">{tr('نصيحة من أهل الديرة', 'Local tip')} <DemoTag /></h2>
        <p>{tip}</p>
      </section>

      <div className="mt-4 grid gap-2.5">
        <button onClick={() => setChoosing(true)} disabled={inPlan || Boolean(blocked)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-juniper font-semibold text-white disabled:cursor-default disabled:opacity-50">
          <Icon name={inPlan ? 'bag' : 'plus'} /> {inPlan ? tr('في خطتك ✓', 'In your plan ✓') : tr('أضف لخطتي', 'Add to my plan')}
        </button>
        <p role="status" className="text-center text-sm text-muted empty:hidden">
          {blocked}
          {inPlan && <>{tr('مضاف في اليوم', 'Added to day')} {day + 1} · {label(SLOTS[plan.days[day].indexOf(place.id)]?.label)}. <Link to={`/my-plan?day=${day + 1}`} className="font-semibold text-juniper underline">{tr('اعرض خطتي', 'View my plan')}</Link></>}
        </p>
        {saveFailed && <p role="alert" className="rounded-xl bg-[#fcebc4] p-3 text-sm">{tr('ما قدرنا نحفظ الإضافة. تأكد إن المتصفح يسمح بحفظ بيانات الموقع.', 'We could not save this. Make sure your browser allows site data.')}</p>}
        <a href={mapsUrl(place)} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-juniper bg-white font-semibold text-juniper">
          <Icon name="pin" /> {tr('افتح في خرائط قوقل', 'Open in Google Maps')}
        </a>
      </div>

      {choosing && (
        <Sheet title={tr('وين تضيفه؟', 'Where to add it?')} onClose={() => setChoosing(false)}>
          {!plan && <p className="mb-3 text-sm text-muted">{tr('ما عندك خطة، فبنبدأ لك خطة من يوم واحد.', 'You have no plan yet, so we will start a one-day plan.')}</p>}
          {offSeason && <p className="mb-3 rounded-xl bg-[#fcebc4] p-3 text-sm">{tr(`هذا المكان مو من أماكن ${target.answers.season}، موسم خطتك.`, `This place is not a ${label(target.answers.season).toLowerCase()} place, your plan's season.`)}</p>}
          {target.days.map((ids, d) => (
            <section key={d} className="mb-3">
              <h3 className="mb-1 font-bold">{tr('اليوم', 'Day')} {d + 1}</h3>
              <ul className="grid gap-2">
                {SLOTS.map((slot, s) => (
                  <li key={slot.key}>
                    <button onClick={() => add(d, s)} className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-mist bg-white px-3 py-2 text-start hover:border-juniper">
                      <Icon name={slot.key} className="size-6 text-juniper" />
                      <span className="min-w-0 flex-1">
                        <strong className="block font-semibold">{label(slot.label)}</strong>
                        <span className="block text-sm text-muted">{byId.get(ids[s]) ? `${tr('بدل:', 'Replaces:')} ${byId.get(ids[s]).name}` : tr('خانة فاضية', 'Empty slot')}</span>
                      </span>
                      <span className="font-semibold text-juniper">{tr('أضف', 'Add')}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Sheet>
      )}
    </article>
  )
}
