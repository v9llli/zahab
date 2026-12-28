import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { Empty, Loading, LoadError } from '../components/States.jsx'
import { SEASONS, usePlaces } from '../lib/places.js'
import { BUDGETS, DAYS, DEFAULT_ANSWERS, STYLES, buildPlan } from '../lib/planner.js'
import { loadPlan, savePlan } from '../lib/storage.js'
import { useLang } from '../lib/i18n.jsx'

const DAY_LABELS = ['يوم واحد', 'يومين', '3 أيام', '4 أيام', '5 أيام']
const DAY_LABELS_EN = ['1 day', '2 days', '3 days', '4 days', '5 days']
const STYLE_ICONS = { تراثية: 'heritage', عصرية: 'cafe', مختلطة: 'swap' }

const QUESTIONS = [
  { key: 'season', title: 'متى رحلتك؟', en: 'When is your trip?', options: SEASONS.map((s) => ({ value: s.name, label: s.name, icon: s.icon })) },
  { key: 'style', title: 'وش ذوقك؟', en: 'What is your taste?', options: STYLES.map((v) => ({ value: v, label: v, icon: STYLE_ICONS[v] })) },
  { key: 'days', title: 'كم يوم؟', en: 'How many days?', options: DAYS.map((v) => ({ value: v, label: DAY_LABELS[v - 1], icon: 'noon' })) },
  { key: 'budget', title: 'ميزانيتك لليوم؟', en: 'Your daily budget?', options: BUDGETS.map((v) => ({ value: v, label: v, icon: 'bag' })) },
]

export default function Plan() {
  const { tr, label } = useLang()
  const { places, error } = usePlaces()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [answers, setAnswers] = useState(() => {
    const season = SEASONS.find((s) => s.name === params.get('season'))?.name
    return { ...DEFAULT_ANSWERS, ...loadPlan()?.answers, ...(season && { season }) }
  })
  const [step, setStep] = useState(0)
  const [problem, setProblem] = useState(null)
  const heading = useRef(null)

  // ننقل التركيز للسؤال الجديد لقارئ الشاشة.
  const moved = useRef(false)
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [step])

  if (error) return <LoadError />
  if (!places) return <Loading />

  const go = (n) => {
    moved.current = true
    setStep(n)
  }

  function submit(e) {
    e.preventDefault()
    if (step < QUESTIONS.length - 1) return go(step + 1)
    const days = buildPlan(places, answers)
    if (!days.flat().some(Boolean)) return setProblem('none')
    if (!savePlan({ answers, days })) return setProblem('storage')
    navigate('/my-plan')
  }

  if (problem) {
    const none = problem === 'none'
    return (
      <div className="mx-auto mt-6 max-w-xl">
        <Empty icon={none ? 'route' : 'warn'} title={none ? tr('ما لقينا أماكن لهذي الاختيارات', 'No places match these choices') : tr('ما قدرنا نحفظ خطتك', 'We could not save your plan')}
          action={<button onClick={() => { setProblem(null); go(none ? 0 : step) }} className="min-h-12 rounded-xl bg-juniper px-6 font-semibold text-white">{none ? tr('عدّل اختياراتي', 'Edit my choices') : tr('حاول مرة ثانية', 'Try again')}</button>}>
          {none ? tr('جرّب «مختلطة» أو موسماً ثانياً.', 'Try “Mixed” or another season.') : tr('تأكد إن المتصفح يسمح بحفظ بيانات الموقع.', 'Make sure your browser allows site data.')}
        </Empty>
      </div>
    )
  }

  const q = QUESTIONS[step]
  return (
    <form onSubmit={submit} className="mx-auto mt-2 max-w-xl">
      <div className="mb-3 flex gap-1.5" aria-hidden="true">
        {QUESTIONS.map((x, i) => <i key={x.key} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-juniper' : 'bg-mist'}`} />)}
      </div>
      <p className="text-sm text-muted">{tr(`سؤال ${step + 1} من ${QUESTIONS.length}`, `Question ${step + 1} of ${QUESTIONS.length}`)}</p>
      <fieldset key={q.key}>
        <legend>
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-bold outline-none">{tr(q.title, q.en)}</h1>
        </legend>
        <div className="my-4 grid gap-2.5">
          {q.options.map((o) => (
            <label key={o.value} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-mist bg-white px-4 font-semibold has-checked:border-juniper has-checked:bg-[#e3ebe6] has-focus-visible:outline-3 has-focus-visible:outline-juniper">
              <input type="radio" name={q.key} className="sr-only" checked={answers[q.key] === o.value}
                onChange={() => setAnswers({ ...answers, [q.key]: o.value })} />
              <Icon name={o.icon} />
              <span className="flex-1">{q.key === 'days' ? tr(o.label, DAY_LABELS_EN[o.value - 1]) : label(o.label)}</span>
              {answers[q.key] === o.value && <span aria-hidden="true" className="text-juniper">✓</span>}
            </label>
          ))}
        </div>
      </fieldset>
      {q.key === 'budget' && <p className="mb-3 text-sm text-muted">{tr('الميزانية تغيّر التكلفة التقديرية فقط (أسعار للعرض).', 'Budget only changes the estimated cost (demo prices).')}</p>}
      <div className="flex gap-2.5">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0}
          className="min-h-12 flex-1 rounded-xl border-[1.5px] border-juniper bg-white font-semibold text-juniper disabled:cursor-default disabled:opacity-40">{tr('السابق', 'Back')}</button>
        <button type="submit" className="min-h-12 flex-1 rounded-xl bg-juniper font-semibold text-white">
          {step === QUESTIONS.length - 1 ? tr('اعرض خطتي', 'Show my plan') : tr('التالي', 'Next')}
        </button>
      </div>

      <Link to="/places" className="mt-6 flex min-h-16 items-center gap-3 rounded-2xl bg-lilac px-4 py-3 text-ink transition-transform active:scale-[0.98]">
        <Icon name="nature" className="size-7" />
        <span className="flex-1">
          <strong className="block font-head">{tr('تبغى تكتشف عسير أول؟', 'Want to discover Aseer first?')}</strong>
          <span className="block text-sm">{tr('تصفّح كل الأماكن', 'Browse all places')}</span>
        </span>
        <span aria-hidden="true">{tr('←', '→')}</span>
      </Link>
    </form>
  )
}
