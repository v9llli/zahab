import Icon from './Icon.jsx'
import { useLang } from '../lib/i18n.jsx'

export function Empty({ icon, title, children, action }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-[#a9bab5] bg-white px-4 py-7 text-center">
      <Icon name={icon} className="mx-auto size-11 text-juniper" />
      <h3 className="mt-2 font-bold">{title}</h3>
      <p className="text-sm text-muted">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Loading() {
  const { tr } = useLang()
  return (
    <div role="status" aria-label={tr('جارٍ التحميل', 'Loading')} className="mt-4 grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}
    </div>
  )
}

export function LoadError() {
  const { tr } = useLang()
  return (
    <div role="alert" className="mt-4">
      <Empty icon="warn" title={tr('تعذّر تحميل الأماكن', 'Could not load places')}
        action={<button onClick={() => location.reload()} className="min-h-12 rounded-xl bg-juniper px-6 font-semibold text-white">{tr('إعادة المحاولة', 'Try again')}</button>}>
        {tr('تأكد من اتصالك وحاول مرة ثانية.', 'Check your connection and try again.')}
      </Empty>
    </div>
  )
}
