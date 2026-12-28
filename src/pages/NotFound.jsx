import { Link } from 'react-router-dom'
import { Empty } from '../components/States.jsx'
import { useLang } from '../lib/i18n.jsx'

export default function NotFound({ title }) {
  const { tr } = useLang()
  return (
    <div className="mx-auto mt-6 max-w-xl">
      <Empty icon="pin" title={title ?? tr('الصفحة غير موجودة', 'Page not found')}
        action={<Link to="/" className="inline-flex min-h-12 items-center rounded-xl bg-juniper px-6 font-semibold text-white">{tr('ارجع للرئيسية', 'Back to home')}</Link>}>
        {tr('يمكن الرابط قديم.', 'The link may be out of date.')}
      </Empty>
    </div>
  )
}
