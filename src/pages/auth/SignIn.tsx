import { Link } from 'react-router-dom'
import { IconHeart, IconChevronR } from '../../components/icons'

export default function SignIn() {
  return (
    <div>
      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-brand">
        <IconHeart width={22} height={22} />
      </span>
      <h1 className="mb-2 font-serif text-[32px] italic leading-tight text-ink">
        Welcome back, mama.
      </h1>
      <p className="mb-8 text-[13px] leading-relaxed text-muted">
        Your diary missed you. Let's pick up right where you left off.
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" placeholder="amara.diallo@email.com" />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input id="password" type="password" className="input" placeholder="••••••••" />
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <label className="flex items-center gap-2 text-muted">
            <input type="checkbox" defaultChecked className="accent-[#D6226C]" />
            Remember me
          </label>
          <a href="#" className="font-semibold text-brand hover:underline">Forgot password?</a>
        </div>
        <Link to="/app" className="btn-primary w-full">
          Sign in <IconChevronR width={14} height={14} />
        </Link>
      </form>

      <p className="mt-6 text-center text-[12.5px] text-muted">
        New to Natal Diary?{' '}
        <Link to="/auth/signup" className="font-semibold text-brand hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}
