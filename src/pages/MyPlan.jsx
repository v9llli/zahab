import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PlaceCard from '../components/PlaceCard.jsx'
import SwapDialog from '../components/SwapDialog.jsx'
import { Empty, Loading, LoadError } from '../components/States.jsx'
import { usePlaces } from '../lib/places.js'
import { SLOTS, alternatives, price } from '../lib/planner.js'
import { isValidPlan, loadPlan, savePlan } from '../lib/storage.js'
import { useLang } from '../lib/i18n.jsx'

const SLOT_ICONS = { morning: 'morning', noon: 'noon', evening: 'evening' }

function DemoTag() {
  const { tr } = useLang()
  return <span className="rounded-md border border-dashed border-current px-1.5 text-xs opacity-80">{tr('للعرض', 'demo')}</span>
}

export default function MyPlan() {
  const { tr, label } = useLang()
  const { places, error } = usePlaces()
  const [plan, setPlan] = useState(loadPlan)
  const [swapping, setSwapping] = useState(null)
  const [saveFailed, setSaveFailed] = useState(false)
  // اليوم في الرابط، فيبقى عند الرجوع من صفحة المكان.
  const [params, setParams] = useSearchParams()

  if (!isValidPlan(plan)) {
    return (
      <div className="mx-auto mt-6 max-w-xl">
        <Empty icon="bag" title={tr('زهابك فاضي', 'Your bag is empty')}
          action={<Link to="/plan" className="inline-flex min-h-12 items-center rounded-xl bg-juniper px-6 font-semibold text-white">{tr('ابدأ التخطيط', 'Start planning')}</Link>}>
          {tr('جاوب على 4 أسئلة ونجهّز لك خطة لكل يوم.', 'Answer 4 questions and we will plan each day.')}
        </Empty>
      </div>
    )
  }
  if (error) return <LoadError />
  if (!places) return <Loading />

  const { answers, days } = plan
  const byId = new Map(places.map((p) => [p.id, p]))
  const day = Math.min(Math.max(Number(params.get('day')) || 1, 1), days.length) - 1
  const cost = (ids) => ids.reduce((sum, id) => sum + price(byId.get(id), answers.budget), 0)

  function pick(id) {
    const next = { answers, days: days.map((d, i) => (i === day ? SLOTS.map((_, s) => (s === swapping ? id : d[s] ?? null)) : d)) }
    setPlan(next)
    setSaveFailed(!savePlan(next))
    setSwapping(null)
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">{tr('خطتي', 'My plan')} · {label(answers.season)}</h1>
          <p className="text-sm text-muted">{label(answers.style)} · {tr('ميزانية', 'Budget:')} {label(answers.budget)}</p>
        </div>
        <Link to="/plan" className="inline-flex min-h-11 items-center font-semibold text-juniper underline underline-offset-4">{tr('عدّل اختياراتي', 'Edit my choices')}</Link>
      </div>

      {saveFailed && <p role="alert" className="mt-3 rounded-xl bg-[#fcebc4] p-3 text-sm">{tr('ما قدرنا نحفظ التبديل. بيضيع إذا سكّرت الصفحة.', 'We could not save the swap. It will be lost if you close the page.')}</p>}

      <div role="group" aria-label={tr('أيام الرحلة', 'Trip days')} className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {days.map((_, i) => (
          <button key={i} aria-pressed={i === day} onClick={() => setParams({ day: i + 1 }, { replace: true })}
            className={`min-h-11 whitespace-nowrap rounded-full border-[1.5px] px-4 ${i === day ? 'border-juniper bg-juniper text-white' : 'border-mist bg-white'}`}>
            {tr('اليوم', 'Day')} {i + 1}
          </button>
        ))}
      </div>

      <div className="mt-2 grid gap-4 lg:grid-cols-3">
        {SLOTS.map((slot, s) => {
          const place = byId.get(days[day][s])
          return (
            <section key={slot.key} className="flex flex-col">
              <h2 className="mb-1.5 flex items-center gap-1.5 font-bold text-juniper">
                <Icon name={SLOT_ICONS[slot.key]} /> {label(slot.label)}
              </h2>
              <div className="flex-1">
                {place ? <PlaceCard place={place} /> : <Empty icon="warn" title={tr('ما فيه مكان', 'No place')}>{tr('اختر واحداً بنفسك.', 'Pick one yourself.')}</Empty>}
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="text-sm text-muted">{place && <>{tr('تقريباً', 'About')} {price(place, answers.budget)} {tr('ر.س للشخص', 'SAR per person')} <DemoTag /></>}</span>
                <button onClick={() => setSwapping(s)} aria-label={`${tr('بدّل مكان', 'Swap place:')} ${label(slot.label)}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-mist bg-white px-4 text-sm font-semibold text-juniper hover:border-juniper">
                  <Icon name="swap" className="size-5" /> {place ? tr('بدّل', 'Swap') : tr('اختر', 'Choose')}
                </button>
              </div>
            </section>
          )
        })}
      </div>

      <dl className="mt-5 rounded-2xl bg-ink px-4 py-3 text-white">
        <div className="flex items-center justify-between gap-3">
          <dt>{tr('تكلفة اليوم التقديرية', 'Estimated day cost')} <DemoTag /></dt>
          <dd className="font-head font-bold">{cost(days[day])} {tr('ر.س', 'SAR')}</dd>
        </div>
        {days.length > 1 && (
          <div className="flex items-center justify-between gap-3 text-sm opacity-80">
            <dt>{tr(`الرحلة كاملة (${days.length} أيام)`, `Whole trip (${days.length} days)`)}</dt>
            <dd>{cost(days.flat())} {tr('ر.س', 'SAR')}</dd>
          </div>
        )}
      </dl>

      {swapping !== null && (
        <SwapDialog title={`${tr('بديل', 'Swap')} ${label(SLOTS[swapping].label)}`} options={alternatives(places, plan, swapping)} onPick={pick} onClose={() => setSwapping(null)} />
      )}
    </>
  )
}
