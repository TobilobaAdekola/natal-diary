import { Link } from 'react-router-dom'
import { IconChevronR, IconChevronL } from '../../components/icons'

export default function AboutYou() {
  return (
    <div>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-brand">Step 1 of 2</p>
      <h1 className="mb-2 font-serif text-[32px] italic leading-tight text-ink">
        First, a little about you.
      </h1>
      <p className="mb-8 text-[13px] leading-relaxed text-muted">
        This helps us tailor guidance, reminders and size estimates just for you.
      </p>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="dob">Date of birth</label>
            <input id="dob" type="date" className="input" />
          </div>
          <div>
            <label className="label" htmlFor="blood">Blood group</label>
            <select id="blood" className="input">
              <option>O+</option><option>O−</option><option>A+</option><option>A−</option>
              <option>B+</option><option>B−</option><option>AB+</option><option>AB−</option>
              <option>Not sure</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="location">Location</label>
          <input id="location" className="input" placeholder="Abidjan, Côte d'Ivoire" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="height">Height (cm)</label>
            <input id="height" type="number" className="input" placeholder="168" />
          </div>
          <div>
            <label className="label" htmlFor="weight">Pre-pregnancy weight (kg)</label>
            <input id="weight" type="number" className="input" placeholder="62" />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Link to="/auth/signup" className="btn-ghost !px-5">
            <IconChevronL width={14} height={14} /> Back
          </Link>
          <Link to="/auth/about-baby" className="btn-primary flex-1">
            Continue <IconChevronR width={14} height={14} />
          </Link>
        </div>
      </form>
    </div>
  )
}
