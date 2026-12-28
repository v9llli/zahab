import Icon from './Icon.jsx'
import Sheet from './Sheet.jsx'
import { Empty } from './States.jsx'
import { categoryIcon } from '../lib/places.js'
import { useLang } from '../lib/i18n.jsx'

export default function SwapDialog({ title, options, onPick, onClose }) {
  const { tr, label } = useLang()
  return (
    <Sheet title={title} onClose={onClose}>
      {options.length ? (
        <ul className="grid gap-2">
          {options.map((p) => (
            <li key={p.id}>
              <button onClick={() => onPick(p.id)} className="flex min-h-14 w-full items-center gap-3 rounded-2xl border border-mist bg-white px-3 py-2 text-start hover:border-juniper">
                <Icon name={categoryIcon(p)} className="size-6 text-juniper" />
                <span className="min-w-0 flex-1">
                  <strong className="block font-semibold">{p.name}</strong>
                  <span className="block text-sm text-muted">{[p.category, p.area].filter(Boolean).map(label).join(' · ')}</span>
                </span>
                <span className="font-semibold text-juniper">{tr('اختر', 'Choose')}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <Empty icon="swap" title={tr('ما فيه بديل', 'No alternatives')}>{tr('كل الأماكن المناسبة موجودة في خطتك.', 'All matching places are already in your plan.')}</Empty>
      )}
    </Sheet>
  )
}
