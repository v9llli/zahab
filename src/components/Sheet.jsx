import { useEffect, useRef } from 'react'
import { useLang } from '../lib/i18n.jsx'

// نافذة سفلية على الجوال ومتوسطة على الديسكتوب.
export default function Sheet({ title, onClose, children }) {
  const { tr } = useLang()
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="sheet-title"
      className="m-0 mx-auto mt-auto max-h-[75dvh] w-full max-w-lg rounded-t-3xl bg-gypsum text-ink backdrop:bg-ink/55 md:my-auto md:rounded-3xl">
      <div className="sticky top-0 flex items-center justify-between gap-3 bg-gypsum p-4">
        <h2 id="sheet-title" className="text-lg font-bold">{title}</h2>
        <button onClick={() => ref.current.close()} className="min-h-11 rounded-xl border-[1.5px] border-juniper bg-white px-4 font-semibold text-juniper">{tr('إغلاق', 'Close')}</button>
      </div>
      <div className="px-4 pb-4">{children}</div>
    </dialog>
  )
}
