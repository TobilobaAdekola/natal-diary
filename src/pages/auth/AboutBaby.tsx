import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconChevronR, IconChevronL, IconSparkles } from '../../components/icons'

const SEX = ["It's a girl", "It's a boy", 'Surprise me']

export default function AboutBaby() {
  const [sex, setSex] = useState(0)

  return (
    <div>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-brand">Step 2 of 2</p>
      <h1 className="mb-2 font-serif text-[32px] italic leading-tight text-ink">
        And your little one.
      </h1>
      <p className="mb-8 text-[13px] leading-relaxed text-muted">
        Share what you know — you can update any of this as your story unfolds.
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="label" htmlFor="due">Estimated due date</label>
          <input id="due" type="date" defaultValue="2025-05-15" className="input" />
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-blush p-4">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand">
            <IconSparkles width={15} height={15} />
          </span>
          <p className="text-[12.5px] leading-relaxed text-brand-deep">
            <span className="font-semibold">You're about 16 weeks along.</span> Hello,
            second trimester — often the gentlest, glowiest chapter of all.
          </p>
        </div>

        <div>
          <p className="label">Baby's sex (optional)</p>
          <div className="grid grid-cols-3 gap-2">
            {SEX.map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={() => setSex(i)}
                className={`rounded-xl border py-2.5 text-[11.5px] font-medium transition ${
                  sex === i ? 'border-brand bg-blush text-brand-deep' : 'border-blush text-muted'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Link to="/auth/about-you" className="btn-ghost !px-5">
            <IconChevronL width={14} height={14} /> Back
          </Link>
          <Link to="/auth/recap" className="btn-primary flex-1">
            Continue <IconChevronR width={14} height={14} />
          </Link>
        </div>
      </form>
    </div>
  )
}
