import { Link } from 'react-router-dom'
import { IconChevronR, IconCheck } from '../../components/icons'

const ROWS = [
  { label: 'Name', value: 'Amara Diallo' },
  { label: 'Location', value: "Abidjan, Côte d'Ivoire" },
  { label: 'Estimated due date', value: '15 May 2025' },
  { label: 'Currently', value: '16 weeks along' },
  { label: 'Blood group', value: 'O+' },
]

export default function Recap() {
  return (
    <div>
      <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blush text-brand">
        <IconCheck width={22} height={22} />
      </span>
      <h1 className="mb-2 font-serif text-[32px] italic leading-tight text-ink">
        Looking good, Amara.
      </h1>
      <p className="mb-8 text-[13px] leading-relaxed text-muted">
        Everything is in place. Here's the little story we'll be following.
      </p>

      <div className="card mb-6 !p-2">
        {ROWS.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between border-b border-blush px-3.5 py-3 text-[13px] last:border-0"
          >
            <span className="text-muted">{r.label}</span>
            <span className="font-semibold text-ink">{r.value}</span>
          </div>
        ))}
      </div>

      <Link to="/app" className="btn-primary w-full">
        Take me to my dashboard <IconChevronR width={14} height={14} />
      </Link>
      <p className="mt-4 text-center text-[11.5px] text-muted">
        You can edit any of this later under “Make yourself at home”.
      </p>
    </div>
  )
}
