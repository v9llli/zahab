import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { categoryIcon, isPastEvent } from '../lib/places.js'
import { useLang } from '../lib/i18n.jsx'

function Tag({ warn, children }) {
  return (
    <span className={`inline-block rounded-md px-2 text-xs ${warn ? 'bg-[#fcebc4] text-[#6b4700]' : 'bg-mist'}`}>
      {children}
    </span>
  )
}

export default function PlaceCard({ place }) {
  const { tr, label } = useLang()
  return (
    <Link to={`/place/${place.id}`} className="flex h-full items-center gap-3 rounded-2xl border border-mist bg-white p-2.5 transition-colors hover:border-juniper">
      <span className="grid size-18 shrink-0 place-content-center justify-items-center rounded-xl bg-[repeating-linear-gradient(135deg,#e3ebe6_0_8px,#eef2ef_8px_16px)] text-[0.65rem] text-juniper">
        <Icon name={categoryIcon(place)} />
        {tr('صورة مؤقتة', 'No photo')}
      </span>
      <span className="min-w-0 flex-1">
        <strong className="block font-semibold">{place.name}</strong>
        <span className="block text-sm text-muted">{[place.category, place.area].filter(Boolean).map(label).join(' · ')}</span>
        <span className="flex flex-wrap gap-1">
          {place.needsCheck && <Tag warn>{tr('يحتاج تأكيد', 'Needs checking')}</Tag>}
          {isPastEvent(place) ? <Tag warn>{tr('صيف 2026 · انتهت', 'Summer 2026 · ended')}</Tag> : <Tag>{place.seasons.map(label).join(tr('، ', ', ')) || tr('موسمه غير محدد', 'Season not set')}{place.demoSeasons && tr(' · للعرض', ' · demo')}</Tag>}
        </span>
      </span>
    </Link>
  )
}
