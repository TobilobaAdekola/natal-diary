import { Link, Outlet, useLocation } from 'react-router-dom'
import { IconHeart } from '../../components/icons'
import { PregnantIllustration } from '../../components/Illustration'

const STEPS = ['Welcome', 'About you', 'About baby', 'All set']

function stepLabel(pathname: string) {
  if (pathname.includes('signin')) return '01 : Login'
  if (pathname.includes('signup')) return '02 : Sign up'
  if (pathname.includes('about-you')) return '03 : Personal information'
  if (pathname.includes('about-baby')) return '04 : Pregnancy information'
  if (pathname.includes('recap')) return '05 : Information preview'
  return '01 : Login'
}

function stepIndex(pathname: string) {
  if (pathname.includes('about-you')) return 1
  if (pathname.includes('about-baby')) return 2
  if (pathname.includes('recap')) return 3
  return 0
}

export default function AuthLayout() {
  const { pathname } = useLocation()
  const step = stepIndex(pathname)

  return (
    <div className="flex min-h-screen bg-cream">
      <aside className="relative hidden w-[44%] overflow-hidden bg-[#FBEAF1] p-10 text-ink lg:flex lg:flex-col">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/35" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-white/30" />

        <Link to="/auth/signin" className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-brand shadow-soft">
            <IconHeart width={20} height={20} />
          </span>
          <span className="font-serif text-[20px] italic text-brand-deep">Natal Diary</span>
        </Link>

        <div className="relative mt-14">
          <h1 className="font-serif text-[38px] italic leading-tight">
            A little guidance.<br />A lot of love.
          </h1>
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-muted">
            Every kick, every craving, every quiet wonder — kept safe in one
            gentle place, from the first flutter to the first hello.
          </p>
        </div>

        <div className="relative mt-auto">
          <PregnantIllustration className="mx-auto w-full max-w-[300px]" />
          <div className="mt-6 flex items-center justify-center gap-2.5">
            {STEPS.map((label, i) => (
              <span
                key={label}
                title={label}
                className={`h-2 rounded-full transition-all ${
                  i === step ? 'w-7 bg-brand' : i < step ? 'w-2 bg-brand/60' : 'w-2 bg-brand/20'
                }`}
              />
            ))}
          </div>
        </div>
      </aside>

      <main className="relative flex flex-1 items-center justify-center p-6">
        <p className="absolute right-8 top-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand/45">
          {stepLabel(pathname)}
        </p>
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
