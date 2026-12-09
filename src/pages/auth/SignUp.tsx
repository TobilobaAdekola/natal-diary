import { Link } from 'react-router-dom'
import { IconChevronR } from '../../components/icons'

export default function SignUp() {
  return (
    <div>
      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blush font-serif text-[18px] italic text-brand">
        nd
      </span>
      <h1 className="mb-2 font-serif text-[32px] italic leading-tight text-ink">
        Your journey starts here.
      </h1>
      <p className="mb-8 text-[13px] leading-relaxed text-muted">
        A soft place for every milestone — let's set up your diary in a moment.
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="label" htmlFor="name">Full name</label>
          <input id="name" className="input" placeholder="Amara Diallo" />
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" placeholder="amara.diallo@email.com" />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input id="password" type="password" className="input" placeholder="At least 8 characters" />
        </div>
        <Link to="/auth/about-you" className="btn-primary w-full">
          Continue <IconChevronR width={14} height={14} />
        </Link>
      </form>

      <p className="mt-6 text-center text-[12.5px] text-muted">
        Already have a diary?{' '}
        <Link to="/auth/signin" className="font-semibold text-brand hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
