import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { useLang } from '../lib/i18n.jsx'
import LangToggle from './LangToggle.jsx'

const LINKS = [
  { to: '/', icon: 'home', label: 'الرئيسية', en: 'Home' },
  { to: '/plan', icon: 'route', label: 'خطّط', en: 'Plan' },
  { to: '/my-plan', icon: 'bag', label: 'خطتي', en: 'My plan' },
]

export default function Layout() {
  const { tr } = useLang()
  const { pathname } = useLocation()
  // في الرئيسية يطفو الشريط العلوي فوق المشهد الأول.
  const home = pathname === '/'
  const reel = pathname === '/places'
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="relative flex min-h-dvh flex-col pb-20 md:pb-0">
      <header className={`mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-8 ${home ? 'absolute inset-x-0 top-0 z-10 text-white [&_:focus-visible]:outline-white' : ''}`}>
        <Link to="/" className={`flex min-h-11 items-center gap-2 ${home ? 'text-white' : 'text-juniper'}`}>
          <Logo className="size-8" />
          <span className="font-head text-xl font-bold">{tr('زهاب', 'Zahab')}</span>
        </Link>
        <div className="flex items-center gap-6">
        <nav aria-label={tr('التنقل الرئيسي', 'Main navigation')} className="hidden gap-6 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => `py-2 ${home ? (isActive ? 'font-semibold underline underline-offset-8' : 'opacity-85 hover:opacity-100') : isActive ? 'font-semibold text-juniper' : 'text-ink hover:text-juniper'}`}>
              {tr(l.label, l.en)}
            </NavLink>
          ))}
        </nav>
        <LangToggle />
        </div>
      </header>

      <main className={home ? 'w-full flex-1' : `mx-auto w-full max-w-6xl flex-1 px-4 md:px-8 ${reel ? '' : 'pb-8'}`}>
        <Outlet />
      </main>

      <nav aria-label={tr('التنقل السفلي', 'Bottom navigation')} className="fixed inset-x-0 bottom-0 grid grid-cols-3 border-t border-mist bg-white p-1.5 z-20 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end className={({ isActive }) => `flex flex-col items-center py-1 text-xs ${isActive ? 'font-semibold text-juniper' : 'text-muted'}`}>
            <Icon name={l.icon} />
            {tr(l.label, l.en)}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
