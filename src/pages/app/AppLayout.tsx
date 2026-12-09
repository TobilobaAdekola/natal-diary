import { useState } from 'react'
import { NavLink, Link, Outlet } from 'react-router-dom'
import {
  IconHome, IconJourney, IconPulse, IconCalendar, IconBook, IconSliders,
  IconAlert, IconSearch, IconBell, IconLogout, IconHeart, IconMenu, IconClose,
} from '../../components/icons'

const NAV = [
  { to: '/app', label: 'Dashboard', icon: IconHome, end: true },
  { to: '/app/journey', label: 'My Journey', icon: IconJourney },
  { to: '/app/symptoms', label: 'Symptoms', icon: IconPulse },
  { to: '/app/appointments', label: 'Appointments', icon: IconCalendar },
  { to: '/app/resources', label: 'Health Information & Tips', icon: IconBook },
  { to: '/app/settings', label: 'Settings', icon: IconSliders },
]

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-cream">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-30 flex h-screen w-[280px] max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-blush bg-white px-4 py-6 transition-transform duration-200 lg:sticky lg:z-auto lg:w-[240px] lg:max-w-none lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link to="/app" className="flex items-center gap-2 px-0" onClick={() => setSidebarOpen(false)}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M12 21C12 21 4 16 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 16 12 21 12 21Z" />
                <path d="M8.5 12.5c1.2 1.2 5.8 1.2 7 0M12 8v8" />
              </svg>
            </span>
            <span className="flex flex-col leading-none text-ink">
              <span className="font-serif text-[13px] italic">Natal Diary</span>
              <span className="mt-1 text-[6.5px] uppercase tracking-[0.12em] text-muted">Pregnancy companion</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-blush/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <IconClose width={18} height={18} />
          </button>
        </div>

        <nav className="space-y-0.5">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-[11.5px] font-medium leading-tight transition ${
                  isActive ? 'bg-brand text-white' : 'text-[#6F6670] hover:bg-blush/60 hover:text-ink'
                }`
              }
            >
              <Icon width={16} height={16} className={label.length > 18 ? 'shrink-0' : ''} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-lg border border-red-100 bg-red-50 px-3 py-3">
          <p className="flex items-center gap-2 text-[11px] font-semibold text-red-700">
            <IconAlert width={14} height={14} /> Emergency?
          </p>
          <p className="mt-2 text-[8.5px] leading-relaxed text-red-700/70">
            Experiencing severe headache or reduced baby movement — call your hospital or 112 now
          </p>
          <button className="mt-3 w-full rounded-full bg-red-600 py-2 text-[9.5px] font-semibold text-white transition hover:bg-red-700">
            Call my hospital
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-blush bg-cream/80 px-5 py-3.5 backdrop-blur lg:px-8">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-blush bg-white text-muted transition hover:text-brand lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <IconMenu width={18} height={18} />
          </button>

          <Link to="/app" className="flex items-center gap-2 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
              <IconHeart width={14} height={14} />
            </span>
          </Link>

          <label className="relative hidden max-w-sm flex-1 sm:block">
            <IconSearch width={15} height={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input className="input !rounded-full !pl-10" placeholder="Search your diary…" />
          </label>

          <div className="ml-auto flex items-center gap-3">
            <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-blush bg-white text-muted transition hover:text-brand">
              <IconBell width={16} height={16} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand ring-2 ring-white" />
            </button>
            <span className="hidden h-6 w-px bg-blush sm:block" />
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-deep text-[11px] font-bold text-white">
                AD
              </span>
              <div className="hidden leading-tight md:block">
                <p className="text-[12px] font-semibold text-ink">Amara Diallo</p>
                <p className="text-[10.5px] text-muted">Week 16 of 40 weeks</p>
              </div>
            </div>
            <Link to="/auth/signin" title="Sign out" className="text-muted transition hover:text-brand">
              <IconLogout width={16} height={16} />
            </Link>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
