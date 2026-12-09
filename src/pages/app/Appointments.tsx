import { useState } from 'react'
import { Card } from '../../components/ui'
import { IconDots, IconPlus, IconMapPin, IconClock } from '../../components/icons'

const UPCOMING = [
  { day: '11', mon: 'Dec', title: 'Advanced ultrasound & belly check', who: 'Dr. Amina Koné', where: 'Clinic Agnès', time: '9:00 AM', status: 'Confirmed' },
  { day: '13', mon: 'Dec', title: 'Glucose tolerance test', who: 'City Lab Centre', where: 'Plateau', time: '8:30 AM', status: 'Pending' },
  { day: '20', mon: 'Dec', title: 'Growth scan', who: 'Radiology Partners', where: 'Cocody', time: '10:00 AM', status: 'Confirmed' },
  { day: '08', mon: 'Dec', title: 'Prenatal physiotherapy', who: 'M. Bakayoko', where: 'Studio Lumière', time: '4:00 PM', status: 'Completed' },
]

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const DATES: (number | null)[] = [null, null, null, null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]

export default function Appointments() {
  const [tab, setTab] = useState(0)
  const [selected, setSelected] = useState(11)

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-2">
            {['Upcoming', 'Past'].map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  tab === i ? 'bg-brand text-white' : 'bg-white text-muted border border-blush'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="card divide-y divide-blush">
          {UPCOMING.filter((a) => (tab === 0 ? a.status !== 'Completed' : a.status === 'Completed')).map((a) => (
            <div key={a.title} className="flex items-center gap-4 p-4">
              <span className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl ${a.status === 'Completed' ? 'bg-blush text-brand-deep' : 'bg-brand text-white'}`}>
                <span className="text-[16px] font-bold leading-none">{a.day}</span>
                <span className="text-[8px] uppercase opacity-80">{a.mon}</span>
              </span>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-[13.5px] font-semibold text-ink">{a.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[11px] text-muted">
                  <span>{a.who}</span>
                  <span className="flex items-center gap-1"><IconMapPin width={11} height={11} /> {a.where}</span>
                  <span className="flex items-center gap-1"><IconClock width={11} height={11} /> {a.time}</span>
                </p>
              </div>
              <span className={`hidden rounded-full px-3 py-1 text-[10px] font-semibold sm:inline ${
                a.status === 'Confirmed' ? 'bg-blush text-brand-deep'
                : a.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-muted'
              }`}>
                {a.status}
              </span>
              <button className="text-muted hover:text-brand"><IconDots width={16} height={16} /></button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-[16px] italic text-ink">December 2024</h3>
            <span className="chip">This month</span>
          </div>
          <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-muted">
            {DAYS.map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {DATES.map((d, i) => (
              <button
                key={i}
                disabled={!d}
                onClick={() => d && setSelected(d)}
                className={`flex h-8 items-center justify-center rounded-lg text-[11px] transition ${
                  !d ? '' : d === selected ? 'bg-brand font-bold text-white' : 'text-ink hover:bg-blush'
                }`}
              >
                {d ?? ''}
              </button>
            ))}
          </div>
          <button className="btn-primary mt-4 w-full !py-2.5 text-xs"><IconPlus width={14} height={14} /> New Appointment</button>
        </Card>

        <Card title="New Appointment">
          <div className="space-y-3.5">
            <div>
              <label className="label" htmlFor="t">Title</label>
              <input id="t" className="input" placeholder="e.g. Growth scan" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="d">Date</label>
                <input id="d" type="date" className="input" />
              </div>
              <div>
                <label className="label" htmlFor="tm">Time</label>
                <input id="tm" type="time" className="input" />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="loc">Location</label>
              <input id="loc" className="input" placeholder="Clinic or hospital" />
            </div>
            <div>
              <label className="label" htmlFor="n">Notes</label>
              <textarea id="n" rows={2} className="input resize-none" placeholder="Anything to remember…" />
            </div>
            <button className="btn-primary w-full">Schedule appointment</button>
            <p className="rounded-xl bg-blush px-3.5 py-2.5 text-center text-[11px] font-medium text-brand-deep">
              You'll get a kind nudge 24 hours before every appointment.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
